import { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  Image,
  Alert,
  StyleSheet,
} from 'react-native';
import { COLORS } from '../theme/colors';
import { MOCK_REMEDIOS } from '../mockMedicamentos';
import CardMedicamento from '../components/CardMedicamento';

function formatarDataExtenso() {
  const hoje = new Date();
  const texto = hoje.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function horaAtualHHMM() {
  const agora = new Date();
  const h = String(agora.getHours()).padStart(2, '0');
  const m = String(agora.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

export default function HojeScreen() {
  const [doses, setDoses] = useState(MOCK_REMEDIOS);

  const proximaDose = useMemo(() => {
    return (
      doses.find((item) => item.status === 'PENDENTE' || item.status === 'ADIADO') ||
      doses[0] ||
      null
    );
  }, [doses]);

  const outrasDoses = useMemo(() => {
    if (!proximaDose) return [];
    return doses.filter((item) => item.id !== proximaDose.id);
  }, [doses, proximaDose]);

  function aplicarStatus(id, novoStatus, horaConfirmacao = null) {
    setDoses((listaAtual) =>
      listaAtual.map((item) => {
        if (item.id !== id) return item;
        return {
          ...item,
          status: novoStatus,
          confirmadoEm: novoStatus === 'TOMADO' ? horaConfirmacao : null,
        };
      })
    );
  }

  function marcarComoTomado(dose) {
    if (dose.status === 'TOMADO') {
      Alert.alert(
        'Dose já registrada',
        `"${dose.nome}" já foi marcado como TOMADO${
          dose.confirmadoEm ? ` hoje às ${dose.confirmadoEm}` : ''
        }. Deseja desfazer e voltar para Pendente?`,
        [
          { text: 'Manter Tomado', style: 'cancel' },
          {
            text: 'Desfazer',
            style: 'destructive',
            onPress: () => aplicarStatus(dose.id, 'PENDENTE'),
          },
        ]
      );
      return;
    }

    const hora = horaAtualHHMM();
    aplicarStatus(dose.id, 'TOMADO', hora);
    Alert.alert('Tudo certo!', `"${dose.nome}" registrado como TOMADO às ${hora}.`);
  }

  function marcarComoPulado(dose) {
    aplicarStatus(dose.id, 'PULADO');
    Alert.alert('Dose pulada', `"${dose.nome}" marcado como PULADO hoje.`);
  }

  function lembrarEm10Min(dose) {
    aplicarStatus(dose.id, 'ADIADO');
    Alert.alert(
      'Lembrete adiado',
      `Vamos lembrar de "${dose.nome}" em 10 minutos (simulação da Fase 3; o alarme real entra na Fase 5).`
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={outrasDoses}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <View>
            <Text style={styles.saudacao}>Olá! Veja suas doses de hoje</Text>
            <Text style={styles.data}>{formatarDataExtenso()}</Text>

            {proximaDose ? (
              <View
                style={[
                  styles.destaque,
                  { borderLeftColor: proximaDose.cor || COLORS.primaria },
                ]}
              >
                <Text style={styles.rotuloDestaque}>PRÓXIMA DOSE</Text>

                <View style={styles.topoDestaque}>
                  {proximaDose.fotoUri ? (
                    <Image
                      source={{ uri: proximaDose.fotoUri }}
                      style={styles.fotoGrande}
                    />
                  ) : (
                    <View style={styles.fotoPlaceholderGrande}>
                      <Text style={styles.fotoPlaceholderTexto}>Sem foto</Text>
                    </View>
                  )}

                  <View style={styles.infoDestaque}>
                    <Text style={styles.horaDestaque}>{proximaDose.hora}</Text>
                    <Text style={styles.nomeDestaque}>{proximaDose.nome}</Text>
                    <Text style={styles.dosagemDestaque}>
                      {proximaDose.dosagem}
                    </Text>
                    {proximaDose.instrucoes ? (
                      <Text style={styles.instrucoesDestaque}>
                        {proximaDose.instrucoes}
                      </Text>
                    ) : null}
                  </View>
                </View>

                {proximaDose.status === 'TOMADO' ? (
                  <View style={styles.seloTomado}>
                    <Text style={styles.seloTomadoTexto}>
                      ✓ TOMADO HOJE{proximaDose.confirmadoEm ? ` ÀS ${proximaDose.confirmadoEm}` : ''}
                    </Text>
                    <Pressable
                      onPress={() => marcarComoTomado(proximaDose)}
                      style={styles.botaoSecundario}
                    >
                      <Text style={styles.botaoSecundarioTexto}>
                        Alterar registro
                      </Text>
                    </Pressable>
                  </View>
                ) : (
                  <View style={styles.acoes}>
                    <Pressable
                      onPress={() => marcarComoTomado(proximaDose)}
                      style={styles.botaoTomado}
                    >
                      <Text style={styles.botaoTextoBranco}>✓ Tomei</Text>
                    </Pressable>

                    <View style={styles.linhaSecundaria}>
                      <Pressable
                        onPress={() => lembrarEm10Min(proximaDose)}
                        style={styles.botaoAdiar}
                      >
                        <Text style={styles.botaoAdiarTexto}>
                          Lembrar em 10 min
                        </Text>
                      </Pressable>

                      <Pressable
                        onPress={() => marcarComoPulado(proximaDose)}
                        style={styles.botaoPulei}
                      >
                        <Text style={styles.botaoPuleiTexto}>Pulei</Text>
                      </Pressable>
                    </View>
                  </View>
                )}
              </View>
            ) : null}

            {outrasDoses.length > 0 ? (
              <Text style={styles.secaoTitulo}>Outras doses do dia</Text>
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <CardMedicamento
            nome={item.nome}
            dosagem={item.dosagem}
            hora={item.hora}
            status={item.status}
            fotoUri={item.fotoUri}
            cor={item.cor}
            onPress={() => marcarComoTomado(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.fundo,
  },
  lista: {
    padding: 16,
    paddingBottom: 32,
  },
  saudacao: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
  },
  data: {
    fontSize: 18,
    color: COLORS.textoSecundario,
    marginTop: 4,
    marginBottom: 16,
  },
  destaque: {
    backgroundColor: COLORS.superficie,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.borda,
    borderLeftWidth: 10,
    padding: 16,
    marginBottom: 20,
  },
  rotuloDestaque: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.primaria,
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  topoDestaque: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  fotoGrande: {
    width: 96,
    height: 96,
    borderRadius: 12,
    marginRight: 14,
  },
  fotoPlaceholderGrande: {
    width: 96,
    height: 96,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.borda,
    backgroundColor: COLORS.fundo,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  fotoPlaceholderTexto: {
    fontSize: 15,
    color: COLORS.textoSecundario,
    fontWeight: 'bold',
  },
  infoDestaque: {
    flex: 1,
  },
  horaDestaque: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.primaria,
  },
  nomeDestaque: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
  },
  dosagemDestaque: {
    fontSize: 19,
    color: COLORS.textoSecundario,
    marginTop: 2,
  },
  instrucoesDestaque: {
    fontSize: 16,
    color: COLORS.apoio,
    marginTop: 4,
  },
  acoes: {
    gap: 10,
  },
  botaoTomado: {
    backgroundColor: COLORS.sucesso,
    minHeight: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoTextoBranco: {
    color: COLORS.branco,
    fontSize: 20,
    fontWeight: 'bold',
  },
  linhaSecundaria: {
    flexDirection: 'row',
    gap: 10,
  },
  botaoAdiar: {
    flex: 1.4,
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primaria,
    backgroundColor: COLORS.fundo,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  botaoAdiarTexto: {
    color: COLORS.primaria,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  botaoPulei: {
    flex: 0.8,
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.erro,
    backgroundColor: COLORS.fundo,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  botaoPuleiTexto: {
    color: COLORS.erro,
    fontSize: 17,
    fontWeight: 'bold',
  },
  seloTomado: {
    backgroundColor: COLORS.fundo,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.sucesso,
    padding: 14,
    gap: 10,
  },
  seloTomadoTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.sucesso,
    textAlign: 'center',
  },
  botaoSecundario: {
    minHeight: 48,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.textoSecundario,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoSecundarioTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
  },
  secaoTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
    marginBottom: 12,
  },
});

import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  Pressable,
  Alert,
  StyleSheet,
} from 'react-native';
import { COLORS } from '../theme/colors';

const OPCOES_SONECA = [5, 10, 15];

export default function ConfigScreen() {
  const [lembretesAtivos, setLembretesAtivos] = useState(true);
  const [somAtivo, setSomAtivo] = useState(true);
  const [vibracaoAtiva, setVibracaoAtiva] = useState(true);
  const [sonecaMinutos, setSonecaMinutos] = useState(10);

  function testarAviso() {
    if (!lembretesAtivos) {
      Alert.alert(
        'Lembretes desligados',
        'Ative "Lembretes de doses" antes de testar um aviso.'
      );
      return;
    }

    Alert.alert(
      'Simulação de lembrete',
      `Som: ${somAtivo ? 'Ligado' : 'Desligado'}\nVibração: ${
        vibracaoAtiva ? 'Ligada' : 'Desligada'
      }\nSoneca padrão: ${sonecaMinutos} minutos\n\n(Na Fase 5, isso dispara a notificação real do Expo.)`
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
    >
      <Text style={styles.titulo}>Configurações</Text>
      <Text style={styles.subtitulo}>
        Ajustes visuais da Fase 3 (persistência entra na Fase 4 e alarmes na Fase 5).
      </Text>

      {/* Alarmes e notificações */}
      <Text style={styles.secao}>Alarmes e notificações</Text>
      <View style={styles.card}>
        <View style={styles.linhaSwitch}>
          <View style={styles.textoSwitch}>
            <Text style={styles.itemTitulo}>Lembretes de doses</Text>
            <Text style={styles.itemDescricao}>
              Avisar nos horários cadastrados
            </Text>
          </View>
          <Switch
            value={lembretesAtivos}
            onValueChange={setLembretesAtivos}
            trackColor={{ false: COLORS.borda, true: COLORS.primaria }}
            thumbColor={COLORS.branco}
          />
        </View>

        <View style={styles.divisor} />

        <View style={styles.linhaSwitch}>
          <View style={styles.textoSwitch}>
            <Text style={styles.itemTitulo}>Som do alarme</Text>
            <Text style={styles.itemDescricao}>
              Tocar aviso sonoro ao lembrar
            </Text>
          </View>
          <Switch
            value={somAtivo}
            onValueChange={setSomAtivo}
            disabled={!lembretesAtivos}
            trackColor={{ false: COLORS.borda, true: COLORS.primaria }}
            thumbColor={COLORS.branco}
          />
        </View>

        <View style={styles.divisor} />

        <View style={styles.linhaSwitch}>
          <View style={styles.textoSwitch}>
            <Text style={styles.itemTitulo}>Vibração</Text>
            <Text style={styles.itemDescricao}>
              Vibrar o celular junto com o aviso
            </Text>
          </View>
          <Switch
            value={vibracaoAtiva}
            onValueChange={setVibracaoAtiva}
            disabled={!lembretesAtivos}
            trackColor={{ false: COLORS.borda, true: COLORS.primaria }}
            thumbColor={COLORS.branco}
          />
        </View>

        <View style={styles.divisor} />

        <Text style={styles.itemTitulo}>Tempo de soneca padrão</Text>
        <Text style={styles.itemDescricao}>
          Usado quando tocar em "Lembrar depois"
        </Text>

        <View style={styles.linhaOpcoes}>
          {OPCOES_SONECA.map((min) => {
            const ativo = sonecaMinutos === min;
            return (
              <Pressable
                key={min}
                onPress={() => setSonecaMinutos(min)}
                style={[styles.opcao, ativo && styles.opcaoAtiva]}
              >
                <Text
                  style={[styles.opcaoTexto, ativo && styles.opcaoTextoAtiva]}
                >
                  {min} min
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable onPress={testarAviso} style={styles.botaoTeste}>
          <Text style={styles.botaoTesteTexto}>Testar aviso de lembrete</Text>
        </Pressable>
      </View>

      {/* Dados e acessibilidade */}
      <Text style={styles.secao}>Dados e acessibilidade</Text>
      <View style={styles.card}>
        <Text style={styles.itemTitulo}>Armazenamento local</Text>
        <Text style={styles.itemDescricao}>
          Modo atual: dados de exemplo (SQLite será integrado na Fase 4).
        </Text>

        <View style={styles.divisor} />

        <Text style={styles.itemTitulo}>Leitura facilitada</Text>
        <Text style={styles.itemDescricao}>
          Alto contraste, bordas coloridas e botões grandes ativos por padrão.
        </Text>
      </View>

      {/* Aviso legal */}
      <View style={styles.aviso}>
        <Text style={styles.avisoTitulo}>Aviso importante</Text>
        <Text style={styles.avisoTexto}>
          Este aplicativo é uma ferramenta de auxílio pessoal e não substitui
          diagnósticos, receitas médicas ou orientações de profissionais de
          saúde.
        </Text>
      </View>

      <Text style={styles.rodape}>Dose Certa · Protótipo Fase 3 (Expo Go)</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.fundo,
  },
  conteudo: {
    padding: 16,
    paddingBottom: 36,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
  },
  subtitulo: {
    fontSize: 17,
    color: COLORS.textoSecundario,
    marginTop: 4,
    marginBottom: 14,
  },
  secao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaria,
    marginTop: 6,
    marginBottom: 8,
  },
  card: {
    backgroundColor: COLORS.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.borda,
    padding: 16,
    marginBottom: 16,
  },
  linhaSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 54,
  },
  textoSwitch: {
    flex: 1,
    paddingRight: 12,
  },
  itemTitulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
  },
  itemDescricao: {
    fontSize: 16,
    color: COLORS.textoSecundario,
    marginTop: 2,
    lineHeight: 22,
  },
  divisor: {
    height: 1,
    backgroundColor: COLORS.borda,
    marginVertical: 14,
  },
  linhaOpcoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  opcao: {
    flex: 1,
    minHeight: 50,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.borda,
    backgroundColor: COLORS.fundo,
    justifyContent: 'center',
    alignItems: 'center',
  },
  opcaoAtiva: {
    backgroundColor: COLORS.primaria,
    borderColor: COLORS.primaria,
  },
  opcaoTexto: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
  },
  opcaoTextoAtiva: {
    color: COLORS.branco,
  },
  botaoTeste: {
    marginTop: 16,
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primaria,
    backgroundColor: COLORS.fundo,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoTesteTexto: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primaria,
  },
  aviso: {
    backgroundColor: COLORS.superficie,
    borderRadius: 12,
    borderLeftWidth: 6,
    borderLeftColor: COLORS.primaria,
    borderWidth: 1,
    borderColor: COLORS.borda,
    padding: 16,
  },
  avisoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
    marginBottom: 4,
  },
  avisoTexto: {
    fontSize: 16,
    color: COLORS.textoSecundario,
    lineHeight: 24,
  },
  rodape: {
    marginTop: 16,
    textAlign: 'center',
    fontSize: 15,
    color: COLORS.apoio,
  },
});

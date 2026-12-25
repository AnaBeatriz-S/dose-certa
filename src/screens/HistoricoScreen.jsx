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

const MOCK_HISTORICO_DIAS = [
  {
    id: '2026-12-24',
    tituloDia: 'Ontem · 24 de dezembro',
    registros: [
      {
        id: 'h1',
        nome: 'Losartana',
        dosagem: '50 mg',
        horaPrevista: '08:00',
        horaAcao: '08:05',
        status: 'TOMADO',
        fotoUri: null,
        cor: COLORS.primaria,
        observacao: 'Tomado com água após o café.',
      },
      {
        id: 'h2',
        nome: 'Metformina',
        dosagem: '850 mg',
        horaPrevista: '12:30',
        horaAcao: '12:40',
        status: 'ADIADO',
        fotoUri: null,
        cor: COLORS.atencao,
        observacao: 'Adiado 10 minutos; confirmado em seguida.',
      },
      {
        id: 'h3',
        nome: 'Sinvastatina',
        dosagem: '20 mg',
        horaPrevista: '21:00',
        horaAcao: null,
        status: 'PULADO',
        fotoUri: null,
        cor: COLORS.apoio,
        observacao: 'Sem registro de confirmação no horário.',
      },
    ],
  },
  {
    id: '2026-12-23',
    tituloDia: 'Quarta-feira · 23 de dezembro',
    registros: [
      {
        id: 'h4',
        nome: 'Losartana',
        dosagem: '50 mg',
        horaPrevista: '08:00',
        horaAcao: '08:02',
        status: 'TOMADO',
        fotoUri: null,
        cor: COLORS.primaria,
        observacao: 'Sem observações.',
      },
      {
        id: 'h5',
        nome: 'Metformina',
        dosagem: '850 mg',
        horaPrevista: '12:30',
        horaAcao: '12:30',
        status: 'TOMADO',
        fotoUri: null,
        cor: COLORS.atencao,
        observacao: 'Tomado no horário.',
      },
    ],
  },
];

const FILTROS = [
  { chave: 'TODOS', rotulo: 'Todos' },
  { chave: 'TOMADO', rotulo: 'Tomados' },
  { chave: 'ADIADO', rotulo: 'Adiados' },
  { chave: 'PULADO', rotulo: 'Pulados' },
];

const STATUS_META = {
  TOMADO: { texto: '✓ Tomado', cor: COLORS.sucesso },
  ADIADO: { texto: '⏱ Adiado', cor: COLORS.primaria },
  PULADO: { texto: '✕ Pulado', cor: COLORS.erro },
};

export default function HistoricoScreen() {
  const [filtro, setFiltro] = useState('TODOS');

  const totais = useMemo(() => {
    const todos = MOCK_HISTORICO_DIAS.flatMap((dia) => dia.registros);
    return {
      tomados: todos.filter((r) => r.status === 'TOMADO').length,
      adiados: todos.filter((r) => r.status === 'ADIADO').length,
      pulados: todos.filter((r) => r.status === 'PULADO').length,
    };
  }, []);

  const diasFiltrados = useMemo(() => {
    if (filtro === 'TODOS') return MOCK_HISTORICO_DIAS;

    return MOCK_HISTORICO_DIAS
      .map((dia) => ({
        ...dia,
        registros: dia.registros.filter((r) => r.status === filtro),
      }))
      .filter((dia) => dia.registros.length > 0);
  }, [filtro]);

  function abrirDetalhes(diaTitulo, item) {
    const statusLabel = STATUS_META[item.status]?.texto || item.status;
    Alert.alert(
      `${item.nome} (${item.dosagem})`,
      [
        `Dia: ${diaTitulo}`,
        `Horário previsto: ${item.horaPrevista}`,
        `Situação: ${statusLabel}`,
        `Registro: ${item.horaAcao ? `às ${item.horaAcao}` : 'não confirmado'}`,
        `Observação: ${item.observacao || 'Nenhuma'}`,
      ].join('\n')
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={diasFiltrados}
        keyExtractor={(dia) => dia.id}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <View>
            <Text style={styles.titulo}>Histórico</Text>
            <Text style={styles.subtitulo}>
              Conferência dos últimos dias (dados de exemplo).
            </Text>

            <View style={styles.resumoLinha}>
              <View style={[styles.resumoBox, { borderColor: COLORS.sucesso }]}>
                <Text style={[styles.resumoNumero, { color: COLORS.sucesso }]}>
                  {totais.tomados}
                </Text>
                <Text style={styles.resumoLabel}>Tomados</Text>
              </View>
              <View style={[styles.resumoBox, { borderColor: COLORS.primaria }]}>
                <Text style={[styles.resumoNumero, { color: COLORS.primaria }]}>
                  {totais.adiados}
                </Text>
                <Text style={styles.resumoLabel}>Adiados</Text>
              </View>
              <View style={[styles.resumoBox, { borderColor: COLORS.erro }]}>
                <Text style={[styles.resumoNumero, { color: COLORS.erro }]}>
                  {totais.pulados}
                </Text>
                <Text style={styles.resumoLabel}>Pulados</Text>
              </View>
            </View>

            <View style={styles.filtrosLinha}>
              {FILTROS.map((opcao) => {
                const ativo = filtro === opcao.chave;
                return (
                  <Pressable
                    key={opcao.chave}
                    onPress={() => setFiltro(opcao.chave)}
                    style={[styles.filtroBotao, ativo && styles.filtroAtivo]}
                  >
                    <Text
                      style={[
                        styles.filtroTexto,
                        ativo && styles.filtroTextoAtivo,
                      ]}
                    >
                      {opcao.rotulo}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.vazioBox}>
            <Text style={styles.vazioTexto}>
              Nenhum registro encontrado para esse filtro.
            </Text>
          </View>
        }
        renderItem={({ item: dia }) => (
          <View style={styles.grupoDia}>
            <Text style={styles.tituloDia}>{dia.tituloDia}</Text>

            {dia.registros.map((reg) => {
              const meta = STATUS_META[reg.status] || {
                texto: reg.status,
                cor: COLORS.textoSecundario,
              };

              return (
                <View
                  key={reg.id}
                  style={[
                    styles.card,
                    { borderLeftColor: reg.cor || COLORS.primaria },
                  ]}
                >
                  <View style={styles.topoCard}>
                    {reg.fotoUri ? (
                      <Image
                        source={{ uri: reg.fotoUri }}
                        style={styles.foto}
                      />
                    ) : (
                      <View style={styles.fotoPlaceholder}>
                        <Text style={styles.fotoPlaceholderTexto}>Sem foto</Text>
                      </View>
                    )}

                    <View style={styles.info}>
                      <Text style={styles.hora}>{reg.horaPrevista}</Text>
                      <Text style={styles.nome}>{reg.nome}</Text>
                      <Text style={styles.dosagem}>{reg.dosagem}</Text>

                      <View style={[styles.badge, { borderColor: meta.cor }]}>
                        <Text style={[styles.badgeTexto, { color: meta.cor }]}>
                          {meta.texto}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <Pressable
                    onPress={() => abrirDetalhes(dia.tituloDia, reg)}
                    style={styles.botaoDetalhes}
                  >
                    <Text style={styles.botaoDetalhesTexto}>Detalhes</Text>
                  </Pressable>
                </View>
              );
            })}
          </View>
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
  resumoLinha: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  resumoBox: {
    flex: 1,
    backgroundColor: COLORS.superficie,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  resumoNumero: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  resumoLabel: {
    fontSize: 15,
    color: COLORS.textoSecundario,
    fontWeight: 'bold',
  },
  filtrosLinha: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  filtroBotao: {
    minHeight: 46,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.borda,
    backgroundColor: COLORS.superficie,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filtroAtivo: {
    backgroundColor: COLORS.primaria,
    borderColor: COLORS.primaria,
  },
  filtroTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
  },
  filtroTextoAtivo: {
    color: COLORS.branco,
  },
  grupoDia: {
    marginBottom: 18,
  },
  tituloDia: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
    marginBottom: 10,
  },
  card: {
    backgroundColor: COLORS.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.borda,
    borderLeftWidth: 8,
    padding: 14,
    marginBottom: 12,
  },
  topoCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  foto: {
    width: 68,
    height: 68,
    borderRadius: 10,
    marginRight: 14,
  },
  fotoPlaceholder: {
    width: 68,
    height: 68,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.borda,
    backgroundColor: COLORS.fundo,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  fotoPlaceholderTexto: {
    fontSize: 13,
    color: COLORS.textoSecundario,
    fontWeight: 'bold',
  },
  info: {
    flex: 1,
  },
  hora: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primaria,
  },
  nome: {
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
  },
  dosagem: {
    fontSize: 17,
    color: COLORS.textoSecundario,
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1.5,
    backgroundColor: COLORS.branco,
  },
  badgeTexto: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  botaoDetalhes: {
    marginTop: 12,
    minHeight: 48,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.primaria,
    backgroundColor: COLORS.fundo,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoDetalhesTexto: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.primaria,
  },
  vazioBox: {
    backgroundColor: COLORS.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.borda,
    padding: 20,
    alignItems: 'center',
  },
  vazioTexto: {
    fontSize: 18,
    color: COLORS.textoSecundario,
    textAlign: 'center',
  },
});

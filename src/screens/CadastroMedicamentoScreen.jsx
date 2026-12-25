import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { COLORS } from '../theme/colors';

function obterDataHojeBR() {
  const hoje = new Date();
  const dia = String(hoje.getDate()).padStart(2, '0');
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const ano = hoje.getFullYear();
  return `${dia}/${mes}/${ano}`;
}

function horarioValido(texto) {
  const regex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  return regex.test(texto);
}

export default function CadastroMedicamentoScreen({ route, navigation }) {
  const medicamento = route.params?.medicamento;
  const editando = Boolean(medicamento);

  const [nome, setNome] = useState(medicamento?.nome || '');
  const [dosagem, setDosagem] = useState(medicamento?.dosagem || '');
  const [instrucoes, setInstrucoes] = useState(medicamento?.instrucoes || '');
  const [dataInicio, setDataInicio] = useState(obterDataHojeBR());
  const [continuo, setContinuo] = useState(true);
  const [duracaoDias, setDuracaoDias] = useState('');
  const [novoHorario, setNovoHorario] = useState('');
  const [horarios, setHorarios] = useState(
    medicamento?.hora ? [medicamento.hora] : ['08:00']
  );

  function adicionarHorario() {
    const limpo = novoHorario.trim();
    if (!horarioValido(limpo)) {
      Alert.alert(
        'Horário inválido',
        'Digite no formato HH:MM, por exemplo: 08:00 ou 20:30.'
      );
      return;
    }
    if (horarios.includes(limpo)) {
      Alert.alert('Horário repetido', `O horário ${limpo} já está na lista.`);
      return;
    }
    setHorarios((lista) => [...lista, limpo].sort());
    setNovoHorario('');
  }

  function removerHorario(horaParaRemover) {
    setHorarios((lista) => lista.filter((item) => item !== horaParaRemover));
  }

  function simularFoto() {
    Alert.alert(
      'Foto do remédio',
      'Aqui vai abrir a câmera ou a galeria para fotografar a caixa/frasco. Vamos ligar isso com o expo-image-picker nas próximas etapas.'
    );
  }

  function salvar() {
    if (!nome.trim()) {
      Alert.alert('Falta o nome', 'Digite o nome do remédio antes de salvar.');
      return;
    }
    if (!dosagem.trim()) {
      Alert.alert(
        'Falta a dosagem',
        'Informe a dosagem, por exemplo: 50 mg ou 1 comprimido.'
      );
      return;
    }
    if (horarios.length === 0) {
      Alert.alert(
        'Falta o horário',
        'Adicione pelo menos um horário para este remédio.'
      );
      return;
    }
    if (!continuo) {
      const diasTexto = duracaoDias.trim();
      const dias = Number(diasTexto);
      if (!diasTexto || !Number.isInteger(dias) || dias <= 0) {
        Alert.alert(
          'Duração inválida',
          'Digite um número inteiro de dias maior que zero (ex.: 7 ou 30).'
        );
        return;
      }
    }

    const acao = editando ? 'Alterações validadas' : 'Cadastro validado';
    Alert.alert(
      editando ? 'Edição simulada' : 'Cadastro simulado',
      `${acao} para "${nome.trim()}" (${horarios.join(', ')}).\n\nNa Fase 4, isso vai ser salvo de verdade no SQLite.`,
      [{ text: 'Voltar', onPress: () => navigation.goBack() }]
    );
  }

  function confirmarDesativar() {
    Alert.alert(
      'Desativar remédio?',
      `Os alarmes de "${nome}" serão pausados, mas todo o histórico de doses já tomadas será mantido. Você poderá reativar depois.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Desativar',
          onPress: () => {
            Alert.alert(
              'Desativação simulada',
              'Na Fase 4, isso vai mudar ativo = 0 no banco sem apagar o histórico.',
              [{ text: 'OK', onPress: () => navigation.goBack() }]
            );
          },
        },
      ]
    );
  }

  function confirmarApagar() {
    Alert.alert(
      'Apagar este cadastro?',
      `Use "Apagar" apenas se cadastrou "${nome}" por engano. Se for encerrar um tratamento, prefira "Desativar".`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Apagar',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Exclusão simulada',
              'Na Fase 4, o banco só permite apagar se não houver histórico de doses registradas.',
              [{ text: 'OK', onPress: () => navigation.goBack() }]
            );
          },
        },
      ]
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        {/* Foto real da caixa/frasco (prioridade do MVP) */}
        <Text style={styles.rotulo}>Foto da caixa ou frasco</Text>
        <View style={styles.fotoBox}>
          <Text style={styles.fotoTexto}>Sem foto cadastrada</Text>
          <Pressable style={styles.botaoSecundario} onPress={simularFoto}>
            <Text style={styles.botaoSecundarioTexto}>
              Tirar ou escolher foto
            </Text>
          </Pressable>
        </View>

        {/* Nome */}
        <Text style={styles.rotulo}>Nome do remédio *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: Losartana"
          placeholderTextColor={COLORS.apoio}
          value={nome}
          onChangeText={setNome}
        />

        {/* Dosagem */}
        <Text style={styles.rotulo}>Dosagem / quantidade *</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: 50 mg ou 1 comprimido"
          placeholderTextColor={COLORS.apoio}
          value={dosagem}
          onChangeText={setDosagem}
        />

        {/* Instruções */}
        <Text style={styles.rotulo}>Como tomar (opcional)</Text>
        <TextInput
          style={[styles.input, styles.inputMulti]}
          placeholder="Ex.: Tomar com um copo de água"
          placeholderTextColor={COLORS.apoio}
          value={instrucoes}
          onChangeText={setInstrucoes}
          multiline
        />

        {/* Múltiplos horários */}
        <Text style={styles.rotulo}>Horários do dia *</Text>
        <View style={styles.linhaHorario}>
          <TextInput
            style={[styles.input, styles.inputHorario]}
            placeholder="HH:MM (ex.: 20:00)"
            placeholderTextColor={COLORS.apoio}
            value={novoHorario}
            onChangeText={setNovoHorario}
            keyboardType="numbers-and-punctuation"
            maxLength={5}
          />
          <Pressable style={styles.botaoAdicionar} onPress={adicionarHorario}>
            <Text style={styles.botaoAdicionarTexto}>+ Adicionar</Text>
          </Pressable>
        </View>

        {horarios.length === 0 ? (
          <Text style={styles.textoAjuda}>
            Nenhum horário adicionado ainda.
          </Text>
        ) : (
          <View style={styles.listaHorarios}>
            {horarios.map((hora) => (
              <View key={hora} style={styles.itemHorario}>
                <Text style={styles.itemHorarioTexto}>{hora}</Text>
                <Pressable
                  style={styles.botaoRemover}
                  onPress={() => removerHorario(hora)}
                >
                  <Text style={styles.botaoRemoverTexto}>Remover</Text>
                </Pressable>
              </View>
            ))}
          </View>
        )}

        {/* Data de início */}
        <Text style={styles.rotulo}>Data de início</Text>
        <TextInput
          style={styles.input}
          placeholder="DD/MM/AAAA"
          placeholderTextColor={COLORS.apoio}
          value={dataInicio}
          onChangeText={setDataInicio}
          keyboardType="numbers-and-punctuation"
          maxLength={10}
        />

        {/* Duração (uso contínuo vs temporário) */}
        <Text style={styles.rotulo}>Duração do tratamento</Text>
        <View style={styles.linhaOpcoes}>
          <Pressable
            style={[styles.opcao, continuo && styles.opcaoAtiva]}
            onPress={() => setContinuo(true)}
          >
            <Text style={[styles.opcaoTexto, continuo && styles.opcaoTextoAtiva]}>
              {continuo ? '✓ Uso contínuo' : 'Uso contínuo'}
            </Text>
          </Pressable>
          <Pressable
            style={[styles.opcao, !continuo && styles.opcaoAtiva]}
            onPress={() => setContinuo(false)}
          >
            <Text style={[styles.opcaoTexto, !continuo && styles.opcaoTextoAtiva]}>
              {!continuo ? '✓ Por dias' : 'Por dias'}
            </Text>
          </Pressable>
        </View>

        {!continuo ? (
          <View>
            <Text style={styles.rotulo}>Por quantos dias? *</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex.: 7 ou 30"
              placeholderTextColor={COLORS.apoio}
              value={duracaoDias}
              onChangeText={setDuracaoDias}
              keyboardType="number-pad"
              maxLength={4}
            />
          </View>
        ) : null}

        {/* Botão principal */}
        <Pressable style={styles.botaoSalvar} onPress={salvar}>
          <Text style={styles.botaoSalvarTexto}>
            {editando ? 'Salvar alterações' : 'Salvar remédio'}
          </Text>
        </Pressable>

        {/* Ações extras só no modo edição */}
        {editando ? (
          <View style={styles.secaoGerenciar}>
            <Text style={styles.secaoTitulo}>Outras ações</Text>
            <Pressable style={styles.botaoDesativar} onPress={confirmarDesativar}>
              <Text style={styles.botaoDesativarTexto}>Desativar remédio</Text>
            </Pressable>
            <Pressable style={styles.botaoApagar} onPress={confirmarApagar}>
              <Text style={styles.botaoApagarTexto}>Apagar cadastro</Text>
            </Pressable>
          </View>
        ) : null}

        {/* Aviso legal */}
        <View style={styles.aviso}>
          <Text style={styles.avisoTexto}>
            Este aplicativo é uma ferramenta de auxílio pessoal e não substitui
            diagnósticos, receitas médicas ou orientações de profissionais de
            saúde.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.fundo,
  },
  conteudo: {
    padding: 16,
    paddingBottom: 36,
  },
  rotulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
    marginTop: 14,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.superficie,
    borderWidth: 1.5,
    borderColor: COLORS.borda,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 18,
    color: COLORS.textoPrimario,
    minHeight: 52,
  },
  inputMulti: {
    minHeight: 84,
    textAlignVertical: 'top',
  },
  fotoBox: {
    backgroundColor: COLORS.superficie,
    borderWidth: 1.5,
    borderColor: COLORS.borda,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  fotoTexto: {
    fontSize: 16,
    color: COLORS.textoSecundario,
    marginBottom: 12,
  },
  botaoSecundario: {
    backgroundColor: COLORS.fundo,
    borderWidth: 1.5,
    borderColor: COLORS.primaria,
    borderRadius: 10,
    minHeight: 48,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoSecundarioTexto: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.primaria,
  },
  linhaHorario: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputHorario: {
    flex: 1,
    marginRight: 10,
  },
  botaoAdicionar: {
    backgroundColor: COLORS.primaria,
    borderRadius: 10,
    minHeight: 52,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoAdicionarTexto: {
    color: COLORS.branco,
    fontSize: 17,
    fontWeight: 'bold',
  },
  textoAjuda: {
    fontSize: 16,
    color: COLORS.textoSecundario,
    marginTop: 8,
  },
  listaHorarios: {
    marginTop: 10,
  },
  itemHorario: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.superficie,
    borderWidth: 1,
    borderColor: COLORS.borda,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 8,
    minHeight: 52,
  },
  itemHorarioTexto: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.primaria,
  },
  botaoRemover: {
    borderWidth: 1.5,
    borderColor: COLORS.erro,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  botaoRemoverTexto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.erro,
  },
  linhaOpcoes: {
    flexDirection: 'row',
  },
  opcao: {
    flex: 1,
    minHeight: 52,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.borda,
    backgroundColor: COLORS.superficie,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  opcaoAtiva: {
    borderColor: COLORS.primaria,
    backgroundColor: COLORS.primaria,
  },
  opcaoTexto: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
  },
  opcaoTextoAtiva: {
    color: COLORS.branco,
  },
  botaoSalvar: {
    backgroundColor: COLORS.sucesso,
    minHeight: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  botaoSalvarTexto: {
    color: COLORS.branco,
    fontSize: 20,
    fontWeight: 'bold',
  },
  secaoGerenciar: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.borda,
  },
  secaoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.textoSecundario,
    marginBottom: 12,
  },
  botaoDesativar: {
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.atencao,
    backgroundColor: COLORS.superficie,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  botaoDesativarTexto: {
    color: COLORS.atencao,
    fontSize: 18,
    fontWeight: 'bold',
  },
  botaoApagar: {
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.erro,
    backgroundColor: COLORS.superficie,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoApagarTexto: {
    color: COLORS.erro,
    fontSize: 18,
    fontWeight: 'bold',
  },
  aviso: {
    marginTop: 24,
    backgroundColor: COLORS.superficie,
    borderRadius: 12,
    borderLeftWidth: 6,
    borderLeftColor: COLORS.primaria,
    borderWidth: 1,
    borderColor: COLORS.borda,
    padding: 14,
  },
  avisoTexto: {
    fontSize: 16,
    color: COLORS.textoSecundario,
    lineHeight: 24,
  },
});

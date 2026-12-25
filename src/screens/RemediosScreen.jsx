import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';
import { MOCK_REMEDIOS } from '../mockMedicamentos';
import CardMedicamento from '../components/CardMedicamento';

export default function RemediosScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meus Remédios</Text>
      <Text style={styles.subtitulo}>
        Toque em um remédio para editar, desativar ou apagar.
      </Text>

      <Pressable
        onPress={() => navigation.navigate('CadastroMedicamento')}
        style={styles.botaoNovo}
      >
        <Text style={styles.botaoNovoTexto}>+ Cadastrar novo remédio</Text>
      </Pressable>

      <FlatList
        data={MOCK_REMEDIOS}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <CardMedicamento
            nome={item.nome}
            dosagem={item.dosagem}
            fotoUri={item.fotoUri}
            cor={item.cor}
            onPress={() =>
              navigation.navigate('CadastroMedicamento', { medicamento: item })
            }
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
    paddingHorizontal: 16,
    paddingTop: 16,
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
  botaoNovo: {
    backgroundColor: COLORS.primaria,
    minHeight: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  botaoNovoTexto: {
    color: COLORS.branco,
    fontSize: 19,
    fontWeight: 'bold',
  },
  lista: {
    paddingBottom: 24,
  },
});

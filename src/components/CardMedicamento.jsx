import { View, Text, Pressable, Image, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

const STATUS_CONFIG = {
  TOMADO: {
    texto: '✓ Tomado',
    cor: COLORS.sucesso,
  },
  PENDENTE: {
    texto: '• Pendente',
    cor: COLORS.atencao,
  },
  ATRASADO: {
    texto: '! Atrasado',
    cor: COLORS.erro,
  },
};

export default function CardMedicamento({
  nome,
  dosagem,
  hora,
  status,
  fotoUri,
  cor,
  onPress,
}) {
  const statusInfo = status ? STATUS_CONFIG[status] : null;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { borderLeftColor: cor || COLORS.primaria },
        pressed && styles.cardPressionado,
      ]}
    >
      {/* Área da foto real do medicamento */}
      {fotoUri ? (
        <Image source={{ uri: fotoUri }} style={styles.foto} />
      ) : (
        <View style={styles.fotoPlaceholder}>
          <Text style={styles.fotoPlaceholderTexto}>Sem foto</Text>
        </View>
      )}

      {/* Informações principais */}
      <View style={styles.info}>
        {hora ? <Text style={styles.hora}>{hora}</Text> : null}
        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.dosagem}>{dosagem}</Text>

        {/* Selo multimodal: cor + símbolo + texto */}
        {statusInfo ? (
          <View style={[styles.badge, { borderColor: statusInfo.cor }]}>
            <Text style={[styles.badgeTexto, { color: statusInfo.cor }]}>
              {statusInfo.texto}
            </Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.superficie,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.borda,
    borderLeftWidth: 8,
    padding: 16,
    marginBottom: 14,
    minHeight: 88,
  },
  cardPressionado: {
    opacity: 0.75,
  },
  foto: {
    width: 72,
    height: 72,
    borderRadius: 10,
    marginRight: 16,
  },
  fotoPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.borda,
    backgroundColor: COLORS.fundo,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  fotoPlaceholderTexto: {
    fontSize: 13,
    color: COLORS.textoSecundario,
    textAlign: 'center',
  },
  info: {
    flex: 1,
  },
  hora: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primaria,
    marginBottom: 2,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.textoPrimario,
  },
  dosagem: {
    fontSize: 18,
    color: COLORS.textoSecundario,
    marginTop: 2,
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1.5,
    backgroundColor: COLORS.branco,
  },
  badgeTexto: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

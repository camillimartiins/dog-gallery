
import { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  StatusBar,
} from 'react-native';

const racas = [
  {
    nome: 'Golden Retriever',
    api: 'retriever/golden',
    foto: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?auto=format&fit=crop&w=800&q=85',
    origem: 'Escócia',
    porte: 'Grande',
    temperamento: 'Amigável, inteligente, dócil e brincalhão.',
    expectativa: '10 a 12 anos',
    emoji: '🐕',
  },
  {
    nome: 'Labrador Retriever',
    api: 'labrador',
    foto: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=800&q=85',
    origem: 'Canadá',
    porte: 'Grande',
    temperamento: 'Carinhoso, sociável, ativo e companheiro.',
    expectativa: '10 a 12 anos',
    emoji: '🐕',
  },
  {
    nome: 'Shih Tzu',
    api: 'shihtzu',
    foto: 'https://images.unsplash.com/photo-1597633125097-5a9961e1f03d?auto=format&fit=crop&w=800&q=85',
    origem: 'China',
    porte: 'Pequeno',
    temperamento: 'Afetuoso, alegre, companheiro e tranquilo.',
    expectativa: '10 a 16 anos',
    emoji: '🐶',
  },
  {
    nome: 'Bulldog Francês',
    api: 'bulldog/french',
    foto: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=85',
    origem: 'França',
    porte: 'Pequeno',
    temperamento: 'Carinhoso, sociável, brincalhão e atento.',
    expectativa: '10 a 12 anos',
    emoji: '🐶',
  },
  {
    nome: 'Border Collie',
    api: 'collie/border',
    foto: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=85',
    origem: 'Reino Unido',
    porte: 'Médio',
    temperamento: 'Muito inteligente, ativo, atento e obediente.',
    expectativa: '12 a 15 anos',
    emoji: '🐕',
  },
  {
    nome: 'Pug',
    api: 'pug',
    foto: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=85',
    origem: 'China',
    porte: 'Pequeno',
    temperamento: 'Carinhoso, sociável, divertido e companheiro.',
    expectativa: '13 a 15 anos',
    emoji: '🐶',
  },
  {
    nome: 'Dachshund (Salsichinha)',
    api: 'dachshund',
    foto: 'https://images.unsplash.com/photo-1605638868237-0660a05a135b?auto=format&fit=crop&w=800&q=85',
    origem: 'Alemanha',
    porte: 'Pequeno',
    temperamento: 'Corajoso, curioso, brincalhão e independente.',
    expectativa: '12 a 16 anos',
    emoji: '🐕',
  },
  {
    nome: 'Rottweiler',
    api: 'rottweiler',
    foto: 'https://images.unsplash.com/photo-1567752881298-894bb81f9379?auto=format&fit=crop&w=800&q=85',
    origem: 'Alemanha',
    porte: 'Grande',
    temperamento: 'Leal, confiante, protetor e inteligente.',
    expectativa: '8 a 10 anos',
    emoji: '🐕',
  },
];

export default function HomeScreen() {
  const [racaSelecionada, setRacaSelecionada] = useState(racas[0]);
  const [pesquisa, setPesquisa] = useState('');
  const [apiStatus, setApiStatus] = useState('consultando');
  const [totalRacasApi, setTotalRacasApi] = useState(0);

  useEffect(() => {
    async function consultarApi() {
      try {
        setApiStatus('consultando');

        const resposta = await fetch(
          'https://dog.ceo/api/breeds/list/all'
        );

        const dados = await resposta.json();

        if (!resposta.ok || dados.status !== 'success') {
          throw new Error('Erro na consulta');
        }

        const total = Object.keys(dados.message).length;

        setTotalRacasApi(total);
        setApiStatus('ok');
      } catch {
        setApiStatus('erro');
      }
    }

    consultarApi();
  }, []);

  const racasFiltradas = racas.filter((raca) =>
    raca.nome.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.conteudo}
      >
        <View style={styles.header}>
          <View style={styles.logoLinha}>
            <Text style={styles.pata}>🐾</Text>
            <Text style={styles.logo}>DOG GALLERY</Text>
          </View>

          <Text style={styles.subtitulo}>
            UM MUNDO DE AMOR EM QUATRO PATAS
          </Text>
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerEtiqueta}>
            BEM-VINDO À DOG GALLERY
          </Text>

          <Text style={styles.bannerTitulo}>
            Encontre seu novo melhor amigo.
          </Text>

          <Text style={styles.bannerDescricao}>
            Explore raças, conheça personalidades e descubra
            curiosidades sobre seus cães favoritos.
          </Text>

          <View style={styles.bannerRodape}>
            <Text style={styles.bannerDestaque}>08 RAÇAS</Text>
            <Text style={styles.bannerSeparador}>•</Text>
            <Text style={styles.bannerDestaque}>MUITO CARINHO</Text>
          </View>
        </View>

        <View style={styles.tituloLinha}>
          <View style={styles.tituloTexto}>
            <Text style={styles.tituloSecao}>Explore as raças</Text>
            <Text style={styles.subtituloSecao}>
              Escolha uma raça para conhecer
            </Text>
          </View>

          <View style={styles.contador}>
            <Text style={styles.contadorTexto}>
              {racasFiltradas.length} raças
            </Text>
          </View>
        </View>

        <View style={styles.pesquisaContainer}>
          <Text style={styles.lupa}>⌕</Text>

          <TextInput
            style={styles.input}
            placeholder="Pesquisar raça..."
            placeholderTextColor="#8291A5"
            value={pesquisa}
            onChangeText={setPesquisa}
          />

          {pesquisa !== '' && (
            <TouchableOpacity onPress={() => setPesquisa('')}>
              <Text style={styles.limpar}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.grade}>
          {racasFiltradas.map((raca) => (
            <TouchableOpacity
              key={raca.nome}
              activeOpacity={0.85}
              style={[
                styles.cardRaca,
                racaSelecionada.nome === raca.nome &&
                  styles.cardSelecionado,
              ]}
              onPress={() => setRacaSelecionada(raca)}
            >
              <View style={styles.imagemContainer}>
                <Image
                  source={{ uri: raca.foto }}
                  style={styles.fotoGaleria}
                  resizeMode="cover"
                />

                {racaSelecionada.nome === raca.nome && (
                  <View style={styles.seloSelecionado}>
                    <Text style={styles.seloTexto}>✓</Text>
                  </View>
                )}
              </View>

              <View style={styles.infoRaca}>
                <Text style={styles.nomeRaca} numberOfLines={2}>
                  {raca.nome}
                </Text>

                <Text style={styles.conhecer}>
                  {racaSelecionada.nome === raca.nome
                    ? 'RAÇA SELECIONADA'
                    : 'CONHECER RAÇA  →'}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {racasFiltradas.length === 0 && (
          <View style={styles.semResultado}>
            <Text style={styles.semResultadoEmoji}>🐾</Text>
            <Text style={styles.semResultadoTexto}>
              Nenhuma raça encontrada.
            </Text>
            <Text style={styles.semResultadoSub}>
              Tente pesquisar por outro nome.
            </Text>
          </View>
        )}

        <View style={styles.detalhes}>
          <View style={styles.detalhesCabecalho}>
            <View>
              <Text style={styles.etiquetaDetalhes}>
                FICHA DA RAÇA
              </Text>
              <Text style={styles.tituloDetalhes}>
                Conheça melhor
              </Text>
            </View>

            <View style={styles.emojiDetalhes}>
              <Text style={styles.emojiTexto}>
                {racaSelecionada.emoji}
              </Text>
            </View>
          </View>

          <Text style={styles.nomeDetalhes}>
            {racaSelecionada.nome}
          </Text>

          <View style={styles.linhaOuro} />

          <View style={styles.informacao}>
            <View style={styles.iconeCaixa}>
              <Text style={styles.icone}>🌍</Text>
            </View>
            <View style={styles.textoInformacao}>
              <Text style={styles.rotulo}>PAÍS DE ORIGEM</Text>
              <Text style={styles.valor}>
                {racaSelecionada.origem}
              </Text>
            </View>
          </View>

          <View style={styles.informacao}>
            <View style={styles.iconeCaixa}>
              <Text style={styles.icone}>📏</Text>
            </View>
            <View style={styles.textoInformacao}>
              <Text style={styles.rotulo}>PORTE</Text>
              <Text style={styles.valor}>
                {racaSelecionada.porte}
              </Text>
            </View>
          </View>

          <View style={styles.informacao}>
            <View style={styles.iconeCaixa}>
              <Text style={styles.icone}>❤️</Text>
            </View>
            <View style={styles.textoInformacao}>
              <Text style={styles.rotulo}>TEMPERAMENTO</Text>
              <Text style={styles.valor}>
                {racaSelecionada.temperamento}
              </Text>
            </View>
          </View>

          <View style={styles.informacao}>
            <View style={styles.iconeCaixa}>
              <Text style={styles.icone}>🐾</Text>
            </View>
            <View style={styles.textoInformacao}>
              <Text style={styles.rotulo}>EXPECTATIVA DE VIDA</Text>
              <Text style={styles.valor}>
                {racaSelecionada.expectativa}
              </Text>
            </View>
          </View>

          <View style={styles.apiStatus}>
            <View
              style={[
                styles.apiBolinha,
                apiStatus === 'ok'
                  ? styles.apiOk
                  : apiStatus === 'erro'
                    ? styles.apiErro
                    : styles.apiCarregando,
              ]}
            />

            <Text style={styles.apiTexto}>
              {apiStatus === 'ok'
                ? `Conectado à Dog CEO API • ${totalRacasApi} grupos de raças`
                : apiStatus === 'erro'
                  ? 'Não foi possível consultar a API'
                  : 'Consultando a Dog CEO API...'}
            </Text>
          </View>

          <Text style={styles.aviso}>
            As informações são estimativas gerais e podem variar
            conforme os cuidados e a saúde de cada animal.
          </Text>
        </View>

        <View style={styles.rodape}>
          <Text style={styles.rodapeLogo}>🐾 DOG GALLERY</Text>
          <Text style={styles.rodapeTexto}>
            Feito com carinho para os amantes de cães.
          </Text>
          <Text style={styles.creditos}>
            Fotos: Unsplash • API: Dog CEO
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09182B',
    width: '100%',
    maxWidth: 430,
    alignSelf: 'center',
  },
  scroll: {
    flex: 1,
    width: '100%',
  },
  conteudo: {
    paddingHorizontal: 17,
    paddingTop: 30,
    paddingBottom: 35,
    flexGrow: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  logoLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pata: {
    fontSize: 23,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 2,
  },
  subtitulo: {
    color: '#D6B879',
    fontSize: 9,
    letterSpacing: 2,
    fontWeight: 'bold',
    marginTop: 8,
    textAlign: 'center',
  },
  banner: {
    backgroundColor: '#163453',
    borderRadius: 22,
    padding: 22,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#315477',
  },
  bannerEtiqueta: {
    color: '#E5C27D',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginBottom: 13,
  },
  bannerTitulo: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    lineHeight: 34,
  },
  bannerDescricao: {
    color: '#D1DDE9',
    fontSize: 13,
    lineHeight: 21,
    marginTop: 12,
  },
  bannerRodape: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    gap: 10,
    flexWrap: 'wrap',
  },
  bannerDestaque: {
    color: '#E5C27D',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  bannerSeparador: {
    color: '#FFFFFF',
  },
  tituloLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
    gap: 8,
  },
  tituloTexto: {
    flex: 1,
    minWidth: 0,
  },
  tituloSecao: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtituloSecao: {
    color: '#9EADC0',
    fontSize: 12,
    marginTop: 5,
  },
  contador: {
    backgroundColor: '#D6B879',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },
  contadorTexto: {
    color: '#09182B',
    fontSize: 11,
    fontWeight: 'bold',
  },
  pesquisaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingHorizontal: 14,
    height: 51,
    marginBottom: 20,
    width: '100%',
  },
  lupa: {
    fontSize: 24,
    color: '#526A84',
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: '#10243D',
    fontSize: 14,
    minWidth: 0,
  },
  limpar: {
    color: '#526A84',
    fontSize: 18,
    padding: 5,
  },
  grade: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 15,
    width: '100%',
  },
  cardRaca: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
    elevation: 4,
  },
  cardSelecionado: {
    borderColor: '#D6B879',
  },
  imagemContainer: {
    position: 'relative',
  },
  fotoGaleria: {
    width: '100%',
    height: 145,
    backgroundColor: '#DCE4ED',
  },
  seloSelecionado: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: '#D6B879',
    alignItems: 'center',
    justifyContent: 'center',
  },
  seloTexto: {
    color: '#09182B',
    fontWeight: 'bold',
    fontSize: 15,
  },
  infoRaca: {
    padding: 12,
    minHeight: 77,
    justifyContent: 'center',
  },
  nomeRaca: {
    color: '#10243D',
    fontSize: 13,
    fontWeight: 'bold',
    lineHeight: 18,
  },
  conhecer: {
    color: '#9A783D',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginTop: 7,
  },
  semResultado: {
    alignItems: 'center',
    paddingVertical: 35,
  },
  semResultadoEmoji: {
    fontSize: 35,
  },
  semResultadoTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 10,
  },
  semResultadoSub: {
    color: '#AFC0D5',
    fontSize: 12,
    marginTop: 5,
  },
  detalhes: {
    backgroundColor: '#FFFFFF',
    borderRadius: 21,
    padding: 19,
    marginTop: 29,
    elevation: 5,
    width: '100%',
  },
  detalhesCabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  etiquetaDetalhes: {
    color: '#A1814A',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  tituloDetalhes: {
    color: '#10243D',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },
  emojiDetalhes: {
    width: 49,
    height: 49,
    borderRadius: 16,
    backgroundColor: '#F2EAD9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiTexto: {
    fontSize: 27,
  },
  nomeDetalhes: {
    color: '#10243D',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 17,
  },
  linhaOuro: {
    height: 3,
    width: 48,
    backgroundColor: '#D6B879',
    borderRadius: 3,
    marginTop: 11,
    marginBottom: 10,
  },
  informacao: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#E9EDF2',
  },
  iconeCaixa: {
    width: 40,
    height: 40,
    backgroundColor: '#F1F4F8',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  icone: {
    fontSize: 19,
  },
  textoInformacao: {
    flex: 1,
    minWidth: 0,
  },
  rotulo: {
    color: '#8391A2',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 5,
  },
  valor: {
    color: '#10243D',
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
  },
  apiStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 17,
    backgroundColor: '#F1F5F8',
    padding: 11,
    borderRadius: 10,
  },
  apiBolinha: {
    width: 8,
    height: 8,
    borderRadius: 5,
    marginRight: 9,
  },
  apiOk: {
    backgroundColor: '#24965B',
  },
  apiErro: {
    backgroundColor: '#D34D4D',
  },
  apiCarregando: {
    backgroundColor: '#D6A63D',
  },
  apiTexto: {
    flex: 1,
    minWidth: 0,
    color: '#52647A',
    fontSize: 10,
    fontWeight: '600',
  },
  aviso: {
    color: '#8995A4',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 13,
  },
  rodape: {
    alignItems: 'center',
    marginTop: 30,
  },
  rodapeLogo: {
    color: '#D6B879',
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  rodapeTexto: {
    color: '#AFC0D5',
    fontSize: 11,
    marginTop: 7,
    textAlign: 'center',
  },
  creditos: {
    color: '#71849B',
    fontSize: 10,
    marginTop: 10,
  },
});

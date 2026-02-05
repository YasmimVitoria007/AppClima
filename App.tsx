// importar o React e os hooks useEffect e useState
import React,{useEffect, useState} from "react";

// importa componentes básicos do React Ntive
import { Image, StyleSheet, Text, View}  from "react-native";
function App(): React.JSX.Element{

 // Estado que armazena o nome da cidade
 const[city, setCity] = useState<string>("Presidente Epitácio");

 //estado que armazena a umidade

 const [humidity, setHumidity] = useState<string>("15");

 //estado que armazena a condição do clima
 const [condition, setCondition] = useState<string>("Ensolarado");

 // estado que armazena a probabilidade de chuva
 const [rainProbability, setRainProbability] = useState<string>("30");

 // Estado que armazena a sensação térmica 
 const [feelSlike, setFeelSlike] = useState<string>("41");

 // Estado que armazena a temperatura atual
 const [temperatura, setTemperatura] = useState<string>("37");

 // Estado booleano para controlar se é dia ou noite
 const [night, setNight] = useState<boolean>(false);

 function isNight(){
  // Obtem a hora atual (0 a 23)
  const hour = new Date().getHours();
  console.log(hour);

  // Se for após 18hr ou antes das 6hr, considerar noite
  if (hour >= 18 || hour < 6){
    setNight(true);
  } else {
    setNight(false);
  }
 }

 // Hook que vai ser executado a cada minuto
 useEffect(() => {
  // Executando a verificação assim que o app abre
  isNight();

  // Criar um intervalo que verifica a cada segundo
  const intervalId = setInterval(() => {
    isNight();

    }, 60000);

    //função de limpeza: remove o intervalo ao descontar o componente

    return() => {
      clearInterval(intervalId)
    };
  },[]);

 // Renderização do componente
 return (
    //Container principal com fundo dinâmico (dia ou noite)
    <View
    style={[

        styles.container,
        styles.containerBgDay

      ]}
    >
      
      {/* cabeçalho com o nome da cidade */}
      <View style={styles.header}>
        <Text style={styles.city}>{city}</Text>
      </View>

      {/* container com temperatura e icone */}
      <View style={styles.detailsContainer}>
        <Text style={styles.temperatura}>{temperatura}</Text>
        <Image
         source={require('./assets/images/icon3.png')}
         style={styles.weatherIcon}
/>
      </View>

      {/* Informações adicionais do clima */}
      <View>
        <Text style={styles.weatherCondition}>{condition}</Text>
        <Text style={styles.text}>Sensação Térmica: {feelSlike} °C </Text>
        <Text style={styles.text}>Probabilidade de chuva: {rainProbability} % </Text>
        <Text style={styles.text}>Umidade: {humidity} % </Text>
      </View>

      {/* Imagem decorativa no rodapé */}
      <Image
      source={require('./assets/images/cidade.png')} style={styles.bottomImage}
      />
    </View>
 );
}

// Estilos do aplicativo
const styles = StyleSheet.create({
  // Container principal

  container: {
    flex: 1,
    padding: 20
  },
  containerBgDay:{
    backgroundColor: '#09d3f3'
  },
  containerBgNight:{
    backgroundColor: '#333'
  },

  // Imagem fixa no rodapé da tela
  bottomImage:{
    width: "115%",
    position: "absolute",
    bottom: 0,
    resizeMode:"cover",
    height: "57%"
  },

  // Cabeçalho
  header:{
  flexDirection: "row",
  justifyContent: "center",
  marginBottom: 20
  },

  // Texto do nome d cidade

  city:{
  fontWeight: "bold",
  color: "#fff",
  fontSize: 25
  },

  // icone do clima
  weatherIcon:{
  width: 100,
  height: 100,
  alignSelf:"flex-end",
  marginBottom:20,
  flexDirection: "row"
  },

  //container de temperatura
  detailsContainer:{
  flexDirection: "row",
  justifyContent: "space-between"
  },

// Texto da condição climática
  weatherCondition:{
  fontSize: 18,
  fontWeight: "bold",
  alignSelf:"flex-end",
  marginBottom:20,
  color: "#fff"
  },

  // Texto de temperatura
  temperatura:{
  fontSize: 55,
  marginBottom:20,
  color: "#fff"
  },

  // Texto padrão das informações
  text:{
  fontSize: 17,
  marginBottom:10,
  color: "#fff",
  fontStyle: "italic"
  },

  //

});
// Exportar o componente para uso no app

export default App;
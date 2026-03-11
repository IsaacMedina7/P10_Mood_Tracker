import { StyleSheet, Text, View, Image, ImageBackground, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { Ionicons } from "@expo/vector-icons";

import icon from './assets/homero_muy_feliz.png';
import icon2 from './assets/homero_feliz.png';
import icon3 from './assets/homero_neutral.png';
import icon4 from './assets/homero_enojado.png';
import icon5 from './assets/homero_muy_enojado.png';
import icon6 from './assets/fondo_btn_subir.png';
import icon7 from './assets/fondo_btn_bajar.png';

const App = () => {

  const [contador, setContador] = useState(0);

  const [mensaje, setMensaje] = useState('Me siento normal');
  const [imagen, setImagen] = useState(icon3);

  const subirAnimo = () => {
    if (contador < 10) {
      setContador(contador + 1);
    }
  };
  const bajarAnimo = () => {
    if (contador > -10) {
      setContador(contador - 1);
    }
  };

  useEffect(() => {
    if (contador >= 10) {
      // Muy feliz
      setMensaje('¡Me siento increíble!');
      setImagen(icon);

    } else if (contador >= 5) {
      // Feliz
      setMensaje('Me siento feliz');
      setImagen(icon2);

    } else if (contador >= 0 && contador < 5) {
      // Neutral
      setMensaje('Me siento normal');
      setImagen(icon3);

    } else if (contador < 0 && contador > -5) {
      // Enojado
      setMensaje('Me siento enojado');
      setImagen(icon4);

    } else if (contador <= -5 && contador >= -10) {
      // Muy enojado
      setMensaje('¡Me siento muy enojado!');
      setImagen(icon5);
    }

  }, [contador]);



  return (

    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerText}>¿Cómo te sientes hoy?</Text>
      </View>

      <Image source={imagen} style={styles.homeroImg} />

      <Text style={styles.mensajeText}>{mensaje}</Text>

      <Text style={styles.contadorText}>Contador: {contador}</Text>
      <Text style={styles.contadorText}>10 = Muy Feliz          -10 = Muy Enojado</Text>

      <View style={styles.btns}>

        <TouchableOpacity style={styles.btnSubir} onPress={subirAnimo} >
          <ImageBackground source={icon6} style={styles.btnSubir} imageStyle={styles.btnImageStyle}>
            <Text style={styles.btnsText}>Subir ánimo</Text>
          </ImageBackground>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnBajar} onPress={bajarAnimo}>
          <ImageBackground source={icon7} style={styles.btnBajar} imageStyle={styles.btnImageStyle}>
            <Text style={styles.btnsText}>Bajar ánimo</Text>
          </ImageBackground>
        </TouchableOpacity>

      </View>

    </View>


  );
}

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#74D6F7',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 80,
    gap: 50,
  },
  header: {
    backgroundColor: '#FFE980',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'black',
  },
  homeroImg: {
    width: 350,
    height: 350,
    resizeMode: 'contain',
  },
  mensajeText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1a1a1a',
    textShadowColor: '#74D6F7',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
    textAlign: 'center',
  },
  contadorText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginTop: -30,
  },
  btns: {
    flexDirection: 'row',
    gap: 20,
  },
  btnSubir: {
    width: 150,
    height: 70,
    marginTop: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnBajar: {
    width: 150,
    height: 70,
    marginTop: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnImageStyle: {
    borderRadius: 8,
  },
  btnsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
});

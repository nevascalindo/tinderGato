import React, { useState } from "react";
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity, 
  Animated,
  Dimensions 
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function App() {
  const imagens = [
    require("./images/gatorindo.jpg"), 
    require("./images/gatosurpreso.jpg"),
    require("./images/gatofull.jpg"),
    require("./images/gatonerd.jpg"),
  ];

  const [index, setIndex] = useState(0);
  const [corBorda, setCorBorda] = useState("transparent");
  const [scaleAnim] = useState(new Animated.Value(1));
  const [opacityAnim] = useState(new Animated.Value(1));

  const trocarImagem = (direcao) => {
    
    Animated.parallel([
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: direcao === "direita" ? 0.8 : 1.2,
        duration: 300,
        useNativeDriver: true,
      })
    ]).start(() => {
      setIndex((prev) => (prev + 1) % imagens.length);
      
      scaleAnim.setValue(1);
      opacityAnim.setValue(0);
      
      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 4,
          tension: 40,
          useNativeDriver: true,
        })
      ]).start();
    });
  };

  const handleGostei = () => {
    setCorBorda("#10b981");
    Animated.timing(scaleAnim, {
      toValue: 1.05,
      duration: 200,
      useNativeDriver: true,
    }).start();
    
    setTimeout(() => {
      trocarImagem("direita");
      setTimeout(() => setCorBorda("transparent"), 600);
    }, 500);
  };

  const handleNaoGostei = () => {
    setCorBorda("#ef4444");
    Animated.timing(scaleAnim, {
      toValue: 0.95,
      duration: 200,
      useNativeDriver: true,
    }).start();
    
    setTimeout(() => {
      trocarImagem("esquerda");
      setTimeout(() => setCorBorda("transparent"), 600);
    }, 500);
  };

  const imagemStyle = {
    transform: [{ scale: scaleAnim }],
    opacity: opacityAnim,
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Encontrei um gatinho! 🐱</Text>
      <Text style={styles.subtitle}>Qual você prefere?</Text>

      <View style={styles.imagemWrapper}>
        <Animated.View style={[styles.imagemContainer, imagemStyle]}>
          <Image
            source={imagens[index]}
            style={[styles.imagem, { borderColor: corBorda }]}
          />
        </Animated.View>
      </View>

      <View style={styles.indicadorContainer}>
        {imagens.map((_, i) => (
          <View 
            key={i} 
            style={[
              styles.indicador, 
              i === index ? styles.indicadorAtivo : styles.indicadorInativo
            ]} 
          />
        ))}
      </View>

      <View style={styles.botoes}>
        <TouchableOpacity 
          style={[styles.botao, styles.botaoNaoGostei]} 
          onPress={handleNaoGostei}
          activeOpacity={0.7}
        >
          <Ionicons name="close-circle" size={24} color="#fff" />
          <Text style={styles.textoBotao}>Não Gostei</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botao, styles.botaoGostei]} 
          onPress={handleGostei}
          activeOpacity={0.7}
        >
          <Ionicons name="heart-circle" size={24} color="#fff" />
          <Text style={styles.textoBotao}>Gostei</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contadorContainer}>
        <Text style={styles.contador}>
          {index + 1} / {imagens.length}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    marginBottom: 8,
    fontWeight: "700",
    color: "#1e293b",
    fontFamily: "System",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
    color: "#64748b",
    fontWeight: "500",
    fontFamily: "System",
  },
  imagemWrapper: {
    width: 320,
    height: 320,
    marginBottom: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  imagemContainer: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  imagem: {
    width: "100%",
    height: "100%",
    borderRadius: 24,
    borderWidth: 4,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
  indicadorContainer: {
    flexDirection: "row",
    marginBottom: 32,
    gap: 8,
  },
  indicador: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  indicadorAtivo: {
    backgroundColor: "#3b82f6",
    width: 24,
  },
  indicadorInativo: {
    backgroundColor: "#cbd5e1",
  },
  botoes: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 32,
  },
  botao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    minWidth: 140,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  botaoGostei: {
    backgroundColor: "#10b981",
  },
  botaoNaoGostei: {
    backgroundColor: "#ef4444",
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
    fontFamily: "System",
  },
  contadorContainer: {
    position: "absolute",
    top: 60,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  contador: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
    fontFamily: "System",
  },
});
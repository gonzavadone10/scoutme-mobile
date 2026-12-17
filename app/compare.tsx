import {usePlayers} from '../lib/scout';
import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";



export default function CompareScreen() {
 const {players:jugadores,loading,error}=usePlayers();
  const [player1Index, setPlayer1Index] = useState(0);
  const [player2Index, setPlayer2Index] = useState(8);

  const player1 = jugadores[player1Index % Math.max(1,jugadores.length)];
  const player2 = jugadores[player2Index % Math.max(1,jugadores.length)];

  const nextPlayer1 = () => {
    setPlayer1Index((prev) => (prev + 1) % jugadores.length);
  };

  const nextPlayer2 = () => {
    setPlayer2Index((prev) => (prev + 1) % jugadores.length);
  };

  if(loading||error||jugadores.length<2||!player1||!player2)return <View style={styles.container}><Text style={styles.title}>{loading?'Cargando...':error||'Se necesitan dos jugadores'}</Text></View>;
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.replace("/jugadores")}>
        <Text style={styles.backButtonText}>← Volver a Jugadores</Text>
      </TouchableOpacity>

      <Text style={styles.kicker}>Scouting digital</Text>
      <Text style={styles.title}>Comparar jugadores</Text>
      <Text style={styles.subtitle}>
        Elegí dos perfiles y compará sus estadísticas principales.
      </Text>

      <View style={styles.selectRow}>
        <TouchableOpacity style={styles.playerSelect} onPress={nextPlayer1}>
          <Text style={styles.selectLabel}>Jugador 1</Text>
          <Text style={styles.selectName}>{player1.nombre}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.playerSelect} onPress={nextPlayer2}>
          <Text style={styles.selectLabel}>Jugador 2</Text>
          <Text style={styles.selectName}>{player2.nombre}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.profileCards}>
        <View style={styles.profileCard}>
          <Text style={!player1.demo ? styles.validated : styles.pending}>
            {!player1.demo ? "Perfil registrado" : "Demostración"}
          </Text>
          <Text style={styles.profileName}>{player1.nombre}</Text>
          <Text style={styles.profileText}>{player1.posicion}</Text>
          <Text style={styles.profileText}>{player1.club}</Text>
        </View>

        <View style={styles.profileCard}>
          <Text style={!player2.demo ? styles.validated : styles.pending}>
            {!player2.demo ? "Perfil registrado" : "Demostración"}
          </Text>
          <Text style={styles.profileName}>{player2.nombre}</Text>
          <Text style={styles.profileText}>{player2.posicion}</Text>
          <Text style={styles.profileText}>{player2.club}</Text>
        </View>
      </View>

      <View style={styles.table}>
        <View style={styles.rowHeader}>
          <Text style={styles.cellHeader}>Estadística</Text>
          <Text style={styles.cellHeader}>{player1.nombre}</Text>
          <Text style={styles.cellHeader}>{player2.nombre}</Text>
        </View>

        <CompareRow label="Goles" value1={player1.goles} value2={player2.goles} />
        <CompareRow label="Asistencias" value1={player1.asistencias} value2={player2.asistencias} />
        <CompareRow label="Partidos" value1={player1.partidos} value2={player2.partidos} />
        <CompareRow label="Minutos" value1={player1.minutos} value2={player2.minutos} />
      </View>
    </ScrollView>
  );
}

function CompareRow({
  label,
  value1,
  value2,
}: {
  label: string;
  value1: number;
  value2: number;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.cell}>{label}</Text>
      <Text style={[styles.cell, value1 > value2 && styles.winner]}>{value1}</Text>
      <Text style={[styles.cell, value2 > value1 && styles.winner]}>{value2}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#071a2d",
  },
  content: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 110,
  },
  backButton: {
    backgroundColor: "#1694ff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginBottom: 20,
    alignSelf: "flex-start",
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "800",
  },
  kicker: {
    color: "rgba(255,255,255,0.65)",
    textTransform: "uppercase",
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 8,
  },
  subtitle: {
    color: "rgba(255,255,255,0.78)",
    lineHeight: 21,
    marginBottom: 20,
  },
  selectRow: {
    gap: 12,
    marginBottom: 20,
  },
  playerSelect: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  selectLabel: {
    color: "#94a3b8",
    marginBottom: 6,
    fontWeight: "700",
  },
  selectName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
  },
  table: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  rowHeader: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  row: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
  },
  cellHeader: {
    flex: 1,
    color: "#fff",
    fontWeight: "800",
    textAlign: "center",
    padding: 12,
    fontSize: 12,
  },
  cell: {
    flex: 1,
    color: "rgba(255,255,255,0.85)",
    textAlign: "center",
    padding: 14,
    fontSize: 13,
  },
  winner: {
    color: "#86efac",
    fontWeight: "900",
  },
  profileCards: {
  gap: 12,
  marginBottom: 20,
},

profileCard: {
  backgroundColor: "rgba(255,255,255,0.1)",
  borderRadius: 18,
  padding: 16,
  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.12)",
},

profileName: {
  color: "#fff",
  fontSize: 18,
  fontWeight: "800",
  marginTop: 8,
},

profileText: {
  color: "rgba(255,255,255,0.75)",
  marginTop: 4,
},

validated: {
  color: "#86efac",
  fontWeight: "800",
},

pending: {
  color: "#fde68a",
  fontWeight: "800",
},
});
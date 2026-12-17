import {usePlayers} from '../../lib/scout';
import { router } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";



export default function JugadoresScreen() {
 const {players:jugadores,loading,error}=usePlayers();
  const [search, setSearch] = useState("");
  const [showValidated, setShowValidated] = useState(false);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>Scouting digital</Text>
      <Text style={styles.title}>Jugadores</Text><Text style={styles.subtitle}>{loading?"Cargando...":error||(!jugadores.length?"No hay jugadores":"")}</Text>
      <Text style={styles.subtitle}>
        Explorá perfiles deportivos con estadísticas, club y tipo de perfil.
      </Text>

      <TextInput
        placeholder="Buscar jugador..."
        placeholderTextColor="#94a3b8"
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.filterRow}>

        <TouchableOpacity
          style={[
            styles.filterButton,
            !showValidated && styles.filterButtonActive,
          ]}
          onPress={() => setShowValidated(false)}
        >
          <Text style={styles.filterText}>Todos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            showValidated && styles.filterButtonActive,
          ]}
          onPress={() => setShowValidated(true)}
        >
          <Text style={styles.filterText}>No demo</Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity
        style={styles.compareButton}
        onPress={() => router.push("/compare")}
      >
        <Text style={styles.compareButtonText}>⚔️ Comparar jugadores</Text>
      </TouchableOpacity>

      {jugadores
        .filter((jugador) =>
          jugador.nombre.toLowerCase().includes(search.toLowerCase())
        )
        .filter((jugador) =>
          showValidated ? !jugador.demo : true
        )
        .map((jugador) => (
          <View key={jugador.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.name}>{jugador.nombre}</Text>
                <Text style={styles.position}>{jugador.posicion}</Text>
              </View>

              <Text style={!jugador.demo ? styles.badgeOk : styles.badgePending}>
                {!jugador.demo ? "Perfil registrado" : "Demostración"}
              </Text>
            </View>

            <Text style={styles.club}>{jugador.club}</Text>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{jugador.goles}</Text>
                <Text style={styles.statLabel}>Goles</Text>
              </View>

              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{jugador.asistencias}</Text>
                <Text style={styles.statLabel}>Asist.</Text>
              </View>

              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{jugador.partidos}</Text>
                <Text style={styles.statLabel}>Partidos</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.profileButton}
              onPress={() => router.push(`/player-profile?id=${jugador.id}`)}
            >
              <Text style={styles.profileButtonText}>Ver perfil</Text>
            </TouchableOpacity>
          </View>
        ))}
    </ScrollView>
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
  kicker: {
    color: "rgba(255,255,255,0.65)",
    textTransform: "uppercase",
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 8,
  },
  subtitle: {
    color: "rgba(255,255,255,0.78)",
    lineHeight: 21,
    marginBottom: 20,
  },
  search: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 15,
    marginBottom: 20,
    color: "#0f172a",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 10,
  },
  name: {
    color: "#fff",
    fontSize: 19,
    fontWeight: "800",
  },
  position: {
    color: "#cbd5e1",
    marginTop: 4,
  },
  badgeOk: {
    color: "#86efac",
    fontWeight: "800",
    fontSize: 12,
  },
  badgePending: {
    color: "#fde68a",
    fontWeight: "800",
    fontSize: 12,
  },
  club: {
    color: "rgba(255,255,255,0.75)",
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  statBox: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 14,
    padding: 12,
    alignItems: "center",
  },
  statNumber: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
  },
  statLabel: {
    color: "#cbd5e1",
    fontSize: 12,
    marginTop: 4,
  },
  profileButton: {
    backgroundColor: "#1694ff",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
  },
  profileButtonText: {
    color: "#fff",
    fontWeight: "800",
  },

  filterRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },

  filterButton: {
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
  },

  filterButtonActive: {
    backgroundColor: "#1694ff",
  },

  filterText: {
    color: "#fff",
    fontWeight: "700",
  },

  compareButton: {
  backgroundColor: "#1694ff",
  borderRadius: 14,
  padding: 14,
  alignItems: "center",
  marginBottom: 18,
},

compareButtonText: {
  color: "#fff",
  fontWeight: "800",
},
});
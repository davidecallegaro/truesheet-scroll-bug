import { useRef } from "react";
import { View, Text, ScrollView, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { TrueSheet } from "@lodev09/react-native-true-sheet";

export default function HomeScreen() {
  const sheetRef = useRef<TrueSheet>(null);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TrueSheet Scroll Bug Repro</Text>

      <ScrollView style={styles.scrollView}>
        {Array.from({ length: 50 }, (_, i) => (
          <Text key={i} style={styles.item}>
            Scroll item {i + 1}
          </Text>
        ))}
      </ScrollView>

      <View style={styles.buttons}>
        <Button
          title="Open Sheet"
          onPress={() => sheetRef.current?.present()}
        />
        <Button
          title="Push to Next Screen"
          onPress={() => router.push("/detail")}
        />
      </View>

      <TrueSheet ref={sheetRef} sizes={["medium", "large"]} scrollRef={undefined}>
        <ScrollView style={styles.sheetScroll}>
          {Array.from({ length: 30 }, (_, i) => (
            <Text key={i} style={styles.item}>
              Sheet item {i + 1}
            </Text>
          ))}
        </ScrollView>
      </TrueSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60 },
  title: { fontSize: 18, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  scrollView: { flex: 1, paddingHorizontal: 16 },
  item: { paddingVertical: 12, borderBottomWidth: 1, borderColor: "#eee", fontSize: 16 },
  buttons: { padding: 16, gap: 8 },
  sheetScroll: { padding: 16 },
});

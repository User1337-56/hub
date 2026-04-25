import React, { useState } from "react";
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  Pressable, 
  SafeAreaView, 
  ScrollView, 
  StatusBar,
  TextInput
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function EmailEntryScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  // Function to navigate to Home page
  const handleContinue = () => {
    router.push("/home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* TOP HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Welcome</Text>
          <Pressable style={styles.chatCircle}>
            <Ionicons name="chatbubble-outline" size={24} color="black" />
          </Pressable>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.mainInstruction}>Enter your email address</Text>
          
          <Text style={styles.inputLabel}>Email</Text>
          <View style={styles.inputWrapper}>
            <Ionicons name="mail-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Enter your Email"
              placeholderTextColor="#444"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* CONTINUE BUTTON - Leads to Home Page */}
          <Pressable 
            style={styles.continueButton} 
            onPress={() => router.push ("/login")}
          >
            <Text style={styles.continueText}>Continue</Text>
          </Pressable>

          {/* FOOTER BADGES */}
          <View style={styles.footer}>
            <View style={styles.insuredRow}>
              <Ionicons name="checkmark-circle" size={16} color="#10B981" />
              <Text style={styles.footerText}> Deposits insured by | </Text>
              <View style={styles.tidalBadge}>
                <Text style={styles.tidalText}>~~~ tidal</Text>
              </View>
            </View>

            <Text style={styles.backedByLabel}>Backed By:</Text>
            <View style={styles.partnerRow}>
              <Text style={styles.partnerText}>Google <Text style={styles.smallWeight}>FOR STARTUPS</Text></Text>
              <View style={styles.binanceRow}>
                 <MaterialCommunityIcons name="rhombus" size={14} color="#F3BA2F" />
                 <Text style={styles.partnerText}> BINANCE</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 10,
    marginBottom: 30,
  },
  headerTitle: {
    color: "white",
    fontSize: 34,
    fontWeight: "bold",
  },
  chatCircle: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
  },
  formContainer: {
    paddingHorizontal: 25,
  },
  mainInstruction: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 40,
  },
  inputLabel: {
    color: "#888",
    fontSize: 14,
    marginBottom: 10,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#222",
    borderRadius: 12,
    height: 60,
    paddingHorizontal: 15,
    marginBottom: 30,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: "white",
    fontSize: 16,
  },
  continueButton: {
    backgroundColor: "#111827", // Dark navy/blue-black from image
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  continueText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    marginTop: 60,
    alignItems: "center",
  },
  insuredRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  footerText: {
    color: "#FFF",
    fontSize: 12,
  },
  tidalBadge: {
    backgroundColor: "#1E3A8A",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tidalText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  backedByLabel: {
    color: "#555",
    fontSize: 11,
    fontWeight: "bold",
    marginBottom: 8,
    textTransform: "uppercase",
  },
  partnerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  partnerText: {
    color: "#555",
    fontSize: 12,
    fontWeight: "bold",
  },
  smallWeight: {
    fontWeight: "normal",
    fontSize: 10,
  },
  binanceRow: {
    flexDirection: "row",
    alignItems: "center",
  }
});
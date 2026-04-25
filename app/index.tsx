import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  Pressable, 
  SafeAreaView, 
  ScrollView, 
  StatusBar 
} from 'react-native';
import { useRouter } from 'expo-router';

export default function GetStarted() {
  const router = useRouter();

  // Navigation to the Welcome Page
  const handleGetStarted = () => {
    router.push('/welcome'); 
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          
          {/* NICE LOGO SPACE */}
          <View style={styles.logoWrapper}>
            <Image 
              source={require("../assets/images/Xend-finance2.png")} 
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          {/* BRAND TEXT */}
          <Text style={styles.brandName}>XEND Finance</Text>
          <Text style={styles.tagline}>Secure your future in the digital economy.</Text>

          {/* GET STARTED BUTTON */}
          <View style={styles.buttonContainer}>
            <Pressable 
              style={styles.getStartedBtn} 
              onPress={handleGetStarted}
            >
              <Text style={styles.btnText}>Get Started</Text>
            </Pressable>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // Sleek black background
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  content: {
    width: '100%',
    alignItems: 'center',
  },
  logoWrapper: {
    width: 180,
    height: 180,
    backgroundColor: '#000000', // Subtle dark circle behind logo
    borderRadius: "100%",
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 8,
    borderColor: '#1D4ED8',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  brandName: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  tagline: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '100%',
    marginTop: 60,
  },
  getStartedBtn: {
    backgroundColor: '#1D4ED8', // Primary brand blue
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1D4ED8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  btnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
import React from 'react';
import {  StyleSheet, View, Text, Image, ScrollView, SafeAreaView,TouchableOpacity,Dimensions } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { CHARACTERS } from './catalog';

const { width } = Dimensions.get('window');

export default function CharacterDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const character = CHARACTERS.find(c => c.id === id);

  if (!character) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Персонажа не знайдено</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: character.image }} 
            style={styles.characterImage}
            resizeMode="cover"
          />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.characterName}>{character.name}</Text>
          
          {character.role && (
            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>{character.role}</Text>
            </View>
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Стать</Text>
            <Text style={styles.description}>{character.gender}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Зброя</Text>
            <Text style={styles.description}>{character.weapon}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Опис персонажа</Text>
            <Text style={styles.description}>{character.description}</Text>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  imageContainer: {
    width: width,
    height: 350,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 8,
  },
  characterImage: {
    width: '100%',
    height: '100%',
  },
  infoContainer: {
    padding: 20,
  },
  characterName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 10,
    textAlign: 'center',
  },
  roleBadge: {
    backgroundColor: '#E74C3C',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    alignSelf: 'center',
    marginBottom: 25,
  },
  roleText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  section: {
    padding: 20,
    borderRadius: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#555',
    lineHeight: 26,
  },
  errorText: {
    fontSize: 18,
    color: '#E74C3C',
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 20,
  },
});
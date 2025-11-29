import { useLocalSearchParams, router } from "expo-router";
import { StyleSheet, Text, View, Image, Button, SafeAreaView, ScrollView } from "react-native";

export default function CharacterDetailScreen() {
    const { id, name, image, description } = useLocalSearchParams();

    const imageUrl = Array.isArray(image) ? image[0] : image;
    const charName = Array.isArray(name) ? name[0] : name;
    const charDesc = Array.isArray(description) ? description[0] : description;

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                
                <View style={styles.imageContainer}>
                    <Image 
                        source={{ uri: imageUrl }} 
                        style={styles.image} 
                    />
                </View>

                <View style={styles.infoContainer}>
                    <Text style={styles.idText}>ID: {id}</Text>
                    <Text style={styles.title}>{charName}</Text>
                    <Text style={styles.description}>{charDesc}</Text>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollContent: {
        padding: 20,
        alignItems: 'center',
    },
    imageContainer: {
        width: '100%',
        height: 300,
        borderRadius: 20,
        overflow: 'hidden',
        marginBottom: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    infoContainer: {
        width: '100%',
        marginBottom: 30,
    },
    idText: {
        fontSize: 14,
        color: '#888',
        textAlign: 'center',
        marginBottom: 5,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#107be6ff',
        textAlign: 'center',
        marginBottom: 15,
    },
    description: {
        fontSize: 18,
        lineHeight: 26,
        color: '#444',
        textAlign: 'justify',
    },
});
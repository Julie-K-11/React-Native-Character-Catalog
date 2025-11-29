import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function AboutPage(){
    return (
        <View style={styles.container}>
            <Text>About Page</Text>
            <Link href="/">
                <Text>Go to Main</Text>
            </Link>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        margin: 40
    }
})
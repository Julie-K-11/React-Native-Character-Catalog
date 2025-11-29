import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Text, FlatList, Image, Animated, SafeAreaView, Dimensions, ListRenderItemInfo, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export interface Character {
  id: string;
  name: string;
  image: string;
  gender?: string;
  description: string;
  weapon?: string;
  role?: string;
}


export const CHARACTERS: Character[] = [
  { 
    id: '1', 
    name: 'Maka Albarn', 
    image: 'https://i.pinimg.com/736x/8c/52/9a/8c529a0d61a2d8a851dd516a25de62be.jpg',
    gender: 'Жінка',
    description: 'Мака Альборн - головна героїня серіалу Soul Eater. Вона дуже розумна і цілеспрямована дівчина, яка прагне зробити свою зброю Death Scythe. Мака є партнером Soul Evans і вчиться в Академії Шінігамі.',
    weapon: 'Soul Evans (Коса)',
    role: 'Майстер'
  },
  { 
    id: '2', 
    name: 'Soul Evans', 
    image: 'https://static.wikia.nocookie.net/souleater/images/a/a3/Soul_Evans_%28Pre_Timeskip%29_Profile.png',
    gender:'Чоловік',
    description: 'Soul "Eater" Evans - партнер Мaки і зброя-коса. Він має крутий і спокійний характер, але глибоко дбає про своїх друзів. Soul мріє стати Death Scythe і завжди намагається виглядати круто.',
    weapon: 'Коса',
    role: 'Зброя'
  },
  { 
    id: '3', 
    name: 'Black Star', 
    image: 'https://static.wikia.nocookie.net/souleater/images/c/cc/BlackStar_%28rostro%29.png/revision/latest?cb=20100424042148&path-prefix=es',
    gender: 'Чоловік',
    description: 'Black Star - енергійний і гучний майстер, який прагне стати найсильнішою людиною у світі, перевершуючи навіть богів. Він партнер Tsubaki і завжди готовий до бою. Його впевненість часом перетворюється на зарозумілість.',
    weapon: 'Tsubaki Nakatsukasa',
    role: 'Майстер'
  },
  { 
    id: '4', 
    name: 'Tsubaki Nakatsukasa', 
    image: 'https://static.wikia.nocookie.net/souleater/images/1/11/Tsubaki_Nakatsukasa_Profile.png',
    gender: 'Жінка',
    description: 'Tsubaki - терпляча і добра зброя Black Star. Вона може перетворюватися у різні форми зброї ніндзя і завжди підтримує свого партнера, навіть коли він поводиться нерозумно. Вона є рідною сестрою Маsamune.',
    weapon: 'Ланцюгова коса, сюрикен, димовий меч',
    role: 'Зброя'
  },
  { 
    id: '5', 
    name: 'Death The Kid', 
    image: 'https://static.wikia.nocookie.net/souleater/images/0/0e/Death_the_Kid_%28Pre-Timeskip%29_Profile.png',
    gender: 'Чоловік',
    description: 'Death The Kid - син Лорда Смерті і один з найсильніших майстрів. Він одержимий симетрією до такої міри, що це може заважати йому в бою. Kid використовує два пістолети-близнюків як зброю і має унікальні здібності шінігамі.',
    weapon: 'Liz & Patty Thompson',
    role: 'Майстер / Шінігамі'
  },
  { 
    id: '6', 
    name: 'Patricia Thompson', 
    image: 'https://i.pinimg.com/736x/38/16/ca/3816ca6637a892a87f97e0c719bcd28e.jpg',
    gender: 'Жінка',
    description: 'Patty Thompson - молодша сестра-близнючка і один з двох пістолетів Death The Kid. Вона має дитячий і веселий характер, часто сміється і грається. Patty разом з сестрою були вуличними злочинцями, доки їх не врятував Kid.',
    weapon: 'Пістолет',
    role: 'Зброя'
  },
  { 
    id: '7', 
    name: 'Elizabeth Thompson', 
    image: 'https://i.pinimg.com/736x/b7/53/c2/b753c21d4e6d6f26e5feee2b330f97ef.jpg',
    gender: 'Жінка',
    description: 'Liz Thompson - старша сестра-близнючка і другий пістолет Death The Kid. Вона більш зріла і відповідальна, часом хвилюється за своїх партнерів та боїться страшних речей. Liz дуже цінує Kid за те, що він дав їм нове життя.',
    weapon: 'Пістолет',
    role: 'Зброя'
  },
];

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width / 2) - 20;

type CharacterCardProps = {
  item: Character;
  index: number;
};

const CharacterCard = ({ item, index }: CharacterCardProps) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, delay: index * 100, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 5, delay: index * 100, useNativeDriver: true })
    ]).start();
  }, []);

  const handlePress = () => {
    router.push({
      pathname: '/character',
      params: { id: item.id }
    });
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <Animated.View style={[styles.card, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
          {item.role && <Text style={styles.role}>{item.role}</Text>}
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};

export default function CatalogScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Каталог персонажів</Text>
      <Text style={styles.subtitle}>Soul Eater</Text>
      <FlatList<Character>
        data={CHARACTERS}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }: ListRenderItemInfo<Character>) => (
          <CharacterCard item={item} index={index} />
        )}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    paddingTop: 50,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
    color: '#2C3E50',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#7F8C8D',
    marginBottom: 20,
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 140,
    resizeMode: 'cover',
  },
  textContainer: {
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 4,
  },
  role: {
    fontSize: 12,
    color: '#E74C3C',
    fontWeight: '500',
  },
});
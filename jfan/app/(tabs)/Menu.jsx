import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ImageBackground,
  Dimensions,
  ScrollView,
} from "react-native";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FoodItem from "./../../components/FoodItem";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Feather from "@expo/vector-icons/Feather";
import Octicons from "@expo/vector-icons/Octicons";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

export default function App() {
  return (
    <ScrollView style={styles.mainContainer}>
      <ImageBackground
        source={require("./../../assets/image5.png")}
        style={styles.backgroundContainer}
        resizeMode="cover"
      >
        <View style={styles.locationContainer}>
          <Text style={styles.locationText}>Your Location</Text>
          <AntDesign name="down" size={24} color="white" />
        </View>
        <View style={styles.CityContainer}>
          <EvilIcons name="location" size={30} color="white" />
          <Text style={styles.CityText}>kampala city</Text>

          <View style={styles.iconsContainer}>
            <View style={styles.iconsMagnifynigGlassContainer}>
              <Entypo name="magnifying-glass" size={25} color="white" />
            </View>
            <View style={styles.iconsBellContainer}>
              <FontAwesome name="bell-o" size={24} color="white" />
            </View>
          </View>

          <View style={styles.sloganContainer}>
            <Text style={styles.sloganText}>Provide the best food for you</Text>
          </View>
        </View>
      </ImageBackground>

      <View style={styles.categoryTextContainer}>
        <Text style={styles.CategoryText}>Find by Category</Text>
      </View>

      <View style={styles.seeAllContainer}>
        <Text style={styles.seeAllContainer}>See All</Text>
      </View>

      <View style={styles.categoryContainer}>
        <View style={styles.burgerBorder}>
          <Image
            source={require("./../../assets/Burger.png")}
            style={styles.burgerContainer}
          ></Image>
          <Text>Burger</Text>
        </View>

        <View style={styles.burgerBorder}>
          <Image
            source={require("./../../assets/taco.png")}
            style={styles.burgerContainer}
          ></Image>
          <Text>taco</Text>
        </View>

        <View style={styles.burgerBorder}>
          <Image
            source={require("./../../assets/Drink.png")}
            style={styles.burgerContainer}
          ></Image>
          <Text>Drink</Text>
        </View>

        <View style={styles.burgerBorder}>
          <Image
            source={require("./../../assets/pizza.png")}
            style={styles.burgerContainer}
          ></Image>
          <Text>pizza</Text>
        </View>

        <View style={styles.food}>
          <View style={styles.RightOrganization}>
            <FoodItem
              title={"ordinary Burgers"}
              image={require("./../../assets/ordinaryburger.png")}
              price={"UGX 17,820"}
              distance={"190m"}
              rating={"4.5"}
            />
          </View>

          <View style={styles.leftOrganization}>
            <FoodItem
              title={"burger with meat"}
              image={require("./../../assets/burgerwithmeat.png")}
              price={"UGX 17,820"}
              distance={"190m"}
              rating={"4.5"}
            />
          </View>
          <View style={styles.beefBurger}>
            <FoodItem
              title={"beef burger"}
              image={require("./../../assets/beefburger.png")}
              price={"UGX 17,820"}
              distance={"190m"}
              rating={"4.5"}
            />
          </View>
          <View style={styles.cheeseBurger}>
            <FoodItem
              title={"cheese burger"}
              image={require("./../../assets/cheeseburger.png")}
              price={"UGX 17,820"}
              distance={"190m"}
              rating={"4.5"}
            />
          </View>
        </View>

        <StatusBar style="light" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  backgroundContainer: {
    height: windowHeight * 0.4,
    width: "100%",
  },
  mainContainer: {
    flex: 1,
    backgroundColor: "cream",
  },
  locationContainer: {
    padding: 50,
    paddingLeft: 30,
    flexDirection: "row",
    gap: 5,
    top: 3,
  },
  locationText: {
    color: "white",
    fontSize: 18,
    fontWeight: "400",
  },
  CityText: {
    color: "white",
    fontSize: 20,
    fontWeight: "400",
  },
  CityContainer: {
    marginTop: 2,
    marginLeft: 24,
    flexDirection: "row",
    gap: 5,
    marginRight: 4,
    bottom: 29,
  },
  sloganText: {
    color: "white",
    fontSize: 35,
    fontWeight: "500",
    marginTop: 20,
    paddingVertical: 20,
    marginLeft: 10,
  },
  sloganContainer: {
    padding: 50,
    paddingLeft: 3,
    flexDirection: "row",
    right: 200,
    gap: 7,
    bottom: 29,
    right: 169,
    bottom: 4,
  },

  iconsContainer: {
    position: "absolute",
    left: 150,
  },

  iconsMagnifynigGlassContainer: {
    left: 80,
    borderColor: "white",
    borderWidth: 1,
    height: 40,
    borderRadius: 22,
    width: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  iconsBellContainer: {
    left: 150,
    borderColor: "white",
    borderWidth: 1,
    height: 40,
    borderRadius: 22,
    width: 40,
    justifyContent: "center",
    alignItems: "center",
    bottom: 40,
  },
  burgerContainer: {
    height: 50,
    width: 50,
    right: 1,
    justifyContent: "center",
    alignItems: "center",
    bottom: 14,
    top: 5,
    flexDirection: "row",
  },
  categoryTextContainer: {
    left: 10,
    justifyContent: "center",
  },
  CategoryText: {
    color: "grey",
  },
  seeAllContainer: {
    color: "orange",
    left: 150,
    bottom: 9,
  },
  burgerBorder: {
    borderWidth: 1,
    borderRadius: 10,
    width: 75,
    left: 17,
    height: 89,
    justifyContent: "center",
    alignItems: "center",
    borderColor: "white",
    backgroundColor: "orange",
    justifyContent: "space-between",
  },
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    left: 1,
    bottom: 184,
    gap: 20,
  },
  foodContainer: {
    bottom: 1,
    right: 299,
  },
  ordinaryBurger: {
    width: 140,
    height: 99,
    top: 180,
    borderRadius: 10,
  },
  ordineryBurgerContainer: {
    top: 180,
    justifyContent: "center",
    alignItems: "center",
  },
  Star: {
    right: 59,
  },
  rating: {
    bottom: 20,
    right: 35,
  },

  heartBorder: {
    borderWidth: 1,
    height: 40,
    borderRadius: 20,
    width: 40,
    justifyContent: "center",
    alignItems: "center",
    bottom: 185,
    left: 45,
    backgroundColor: "white",
    borderColor: "red",
  },
  food: {
    flexDirection: "row",
    flexWrap: "wrap",
    top: 280,
    right: 379,
    justifyContent: "center",
    alignItems: "center",
    bottom: 150,
  },
  leftOrganization: {
    left: 5,
  },
  RightOrganization: {
    right: 5,
  },
  beefBurger: {
    right: 10,
  },
  cheeseBurger: {
    left: 10,
  },
  navigationBar: {
    justifyContent: "center",
    alignItems: "flex-start",
    borderWidth: 1,
    bottom: 2,
    backgroundColor: "white",
    height: 110,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    flexDirection: "row",
    gap: 80,
  },
});

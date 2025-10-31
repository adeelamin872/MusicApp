import { NavigationContainer } from "@react-navigation/native";
import Reviews from "./screens/ProfileScreen";
import Screen from "./components/ScreenMain";
import Favorite from "./screens/UserScreen";
import Track from "./screens/EditScreen";
import BottomNavigatorTab from "./components/BottomNavigator";
import FollowersInfo from "./components/Followers";

export default function App() {
  return (
    <Screen>
      <Reviews></Reviews>
      {/* <Favorite></Favorite> */}
      {/* <Track></Track> */}
      <NavigationContainer>
        <BottomNavigatorTab />
      </NavigationContainer>
    </Screen>
  );
}

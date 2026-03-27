import { View, Text, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function ProfileScreen() {
    const navigation = useNavigation();

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}> <Text style={{ fontSize: 24, marginBottom: 20 }}>Tela inicial</Text>


            <Button
                title="Ir para Home"
            onPress={() => navigation.navigate('Home')}
            />
        </View>
    );
}

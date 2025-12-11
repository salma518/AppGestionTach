import React from "react";
import { View } from "react-native";
export default function TaskDetailsScreen({route,navigation}){
    const {tache,numero_tache}=route.params
    return <View>
        <Text>Detail de la tache numero {numero_tache}</Text>
        <Text>Le nom de la tache est {tache}</Text>
        <Button title="Retour a l'acceuil" onPress={()=>navigation.goBack()}/>
    </View>
}
import { Text, TouchableOpacity, View } from 'react-native'

const Button = ({ title , buttonStyle , onPress , icon , styleText , }) => {

const RenderContentIconOrText = () => {

  if(icon) {
    return icon
  }else{
    return <Text style={styleText}>{title}</Text>
  }
}

    return (
      <View>
        <TouchableOpacity style={buttonStyle} onPress={onPress}>
          {RenderContentIconOrText()}
        </TouchableOpacity>
      </View>
    )
  
}
export default Button
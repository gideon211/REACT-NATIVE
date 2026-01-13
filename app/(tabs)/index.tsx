import { View, Image, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import profile from '../../assets/images/profile.jpg'

const Index = () => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1"
      >
        <View className="pt-14 pb-8 items-center justify-center shadow-md bg-white">
          <Image source={profile} className="w-52 h-52 rounded-full" />
        </View>

        <View className="px-6 pt-8 gap-6">
          <View>
            <Text className="text-base font-medium text-gray-600 mb-2">Full Name</Text>
            <TextInput
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-xl p-4 bg-white"
            />
          </View>

          <View>
            <Text className="text-base font-medium text-gray-600 mb-2">Username</Text>
            <TextInput
              placeholder="Username"
              className="w-full border border-gray-300 rounded-xl p-4 bg-white"
            />
          </View>

          <View>
            <Text className="text-base font-medium text-gray-600 mb-2">Email</Text>
            <TextInput
              placeholder="Email"
              keyboardType="email-address"
              autoCapitalize="none"
              className="w-full border border-gray-300 rounded-xl p-4 bg-white"
            />
          </View>
        </View>

        <TouchableOpacity className="absolute bottom-6 left-6 right-6 py-4 rounded-xl bg-green-600 items-center">
          <Text className="text-white text-base font-medium">Save Changes</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default Index

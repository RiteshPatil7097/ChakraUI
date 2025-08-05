import './App.css'
// import { Container, Flex, VStack,Heading ,Text, SimpleGrid, GridItem,Input,Box, Textarea, Select, Checkbox, Button} from '@chakra-ui/react';
import YourDetails from './components/ui/YourDetails';
import Card from './components/ui/Card';
function App() {
  

  return (
    <>
      <div>

              <YourDetails />

              {/* <VStack w={"full"} h={"full"} p={10} spacing={10} 
                      align={"flex-start"} bg={'gray.200'}>
              </VStack> */}
              <Card />
      </div>
    </>
  )
}

export default App

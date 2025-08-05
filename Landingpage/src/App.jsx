import './App.css'
import { Container, Flex, VStack,Heading ,Text, SimpleGrid, GridItem,} from '@chakra-ui/react';

function App() {
  

  return (
    <>
      <div>
        <Container maxW="xl" p="10">
            <Flex h="100vh" py={20}>
              <VStack w={"full"} h={"full"} p={10} spacing={10} 
                      align={"flex-start"}>
                  <Heading>Your Deatils</Heading>
                  <Text>If you already Have an account,click here to log in</Text>
              </VStack>

              <SimpleGrid column={2} columnGap={3} rowGap={2}>
                  <GridItem colSpan={1}>
                     {/* <FormControl>
                        <FormLabel>First Name</FormLabel>
                        <Input placeholder='Enter First Name'/>
                     </FormControl> */}

                     {/* <Box mb={4}>
                        <Text mb={1} fontWeight="medium">First Name</Text>
                        <Input placeholder="Enter First Name" />
                     </Box> */}
                     
                  </GridItem>
              </SimpleGrid>

              <VStack w={"full"} h={"full"} p={10} spacing={10} 
                      align={"flex-start"} bg={'gray.200'}>

                      
              </VStack>
            </Flex>
         </Container>
      </div>
    </>
  )
}

export default App

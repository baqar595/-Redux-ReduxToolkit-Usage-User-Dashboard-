import { 
  Box, 
  Button, 
  Container, 
  Heading, 
  Text, 
  VStack, 
  HStack, 
  IconButton, 
  Skeleton, 
  Stack, 
  Card,
  CardBody 
}
 from '@chakra-ui/react';
 
import { DeleteIcon, DownloadIcon } from '@chakra-ui/icons';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchUsers, deleteUser } from '../features/usersSlice';

export const UserDashboard = () => {
  const dispatch = useAppDispatch();
  const { data, loading } = useAppSelector((state) => state.users);

  return (
    <Container maxW="container.md" py={10}>
      <VStack spacing={6} align="stretch">
        <HStack justify="space-between">
          <Heading size="lg">User Dashboard</Heading>
          <Button 
            leftIcon={<DownloadIcon />} 
            colorScheme="blue" 
            onClick={() => dispatch(fetchUsers())}
            isLoading={loading}
            loadingText="Loading..."
          >
            Load Users
          </Button>
        </HStack>

        <Stack spacing={4}>
          {/* Loading Skeletons */}
          {loading && [1, 2, 3].map((i) => (
            <Skeleton key={i} height="80px" borderRadius="lg" />
          ))}

          {/* User List */}
          {!loading && data.map((user) => (
            <Card key={user.id} variant="outline" size="sm">
              <CardBody>
                <HStack justify="space-between">
                  <Box>
                    <Text fontWeight="bold">{user.name}</Text>
                    <Text fontSize="sm" color="gray.600">{user.email}</Text>
                  </Box>
                  <IconButton
                    aria-label="Delete user"
                    icon={<DeleteIcon />}
                    colorScheme="red"
                    variant="ghost"
                    onClick={() => dispatch(deleteUser(user.id))}
                  />
                </HStack>
              </CardBody>
            </Card>
          ))}

          {/* Empty State */}
          {!loading && data.length === 0 && (
            <Text textAlign="center" color="gray.500" py={10}>
              No users loaded yet.
            </Text>
          )}
        </Stack>
      </VStack>
    </Container>
  );
};
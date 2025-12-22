jest.mock('@apollo/client', () => {
  const actual = jest.requireActual('@apollo/client');
  return { ...actual, useMutation: jest.fn() };
});

describe('useCreateReview', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.resetModules();
  });

  it('calls mutate with variables and returns result', async () => {
    const { useMutation } = require('@apollo/client');
    const mockMutate = jest.fn().mockResolvedValue({ data: { createReview: { repositoryId: '123', rating: 90, text: 'good' } } });
    useMutation.mockImplementation(() => [mockMutate, {}]);

    const useCreateReview = require('../useCreateReview').default;
    const { createReview } = useCreateReview();

    const res = await createReview({ repositoryName: 'repo', ownerName: 'owner', rating: 90, text: 'good' });

    expect(mockMutate).toHaveBeenCalledTimes(1);
    expect(mockMutate).toHaveBeenCalledWith({ variables: { review: { repositoryName: 'repo', ownerName: 'owner', rating: 90, text: 'good' } } });
    expect(res).toEqual({ repositoryId: '123', rating: 90, text: 'good' });
  });
});
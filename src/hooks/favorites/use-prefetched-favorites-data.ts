import type { Favorite } from '@/generated/graphql';
import { useAuth } from '@/contexts/auth-provider';
import { useFavorite } from '@/contexts/favorite-provider';

type PrefetchedFavoritesData = {
  favorites: Favorite[];
  workspaceFavorites: Favorite[];
  currentWorkspaceMemberId: string | undefined;
};

export const usePrefetchedFavoritesData = (): PrefetchedFavoritesData => {
  const { workspaceMember } = useAuth();
  const { prefetchFavorites } = useFavorite();
  const currentWorkspaceMemberId = workspaceMember?.id;

  const favorites = prefetchFavorites.filter(
    favorite => favorite.forWorkspaceMemberId === currentWorkspaceMemberId,
  );
  const workspaceFavorites = prefetchFavorites.filter(
    favorite => favorite.forWorkspaceMemberId === null,
  );

  return {
    favorites,
    workspaceFavorites,
    currentWorkspaceMemberId,
  };
};

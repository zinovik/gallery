import { Link } from 'react-router-dom';
import { getDefaultByDateStartDate, getLinks } from '../services/utils';
import { selectAllAlbums } from '../app/stateSlices/allAlbumsAndFilesSlice';
import { useAppSelector } from '../app/hooks';
import { PARAMETER_DATE_RANGES } from '../constants';

interface Props {
  albumPath?: string;
  currentPath?: string;
  isAlbumTitle?: boolean;
  align?: 'left';
  defaultByDate?: boolean;
}

export const Navigation = ({
  albumPath,
  currentPath,
  isAlbumTitle,
  align,
  defaultByDate,
}: Props) => {
  const allAlbums = useAppSelector(selectAllAlbums);

  const links = getLinks({
    albumPath,
    currentPath,
    allAlbums,
    isAlbumTitle,
  });

  return (
    <nav style={{ textAlign: align || 'right' }}>
      {links.map((link, index) => (
        <span key={link.url}>
          {index > 0 && ' | '}
          <Link
            to={`${link.url}${defaultByDate ? `?${PARAMETER_DATE_RANGES}=${getDefaultByDateStartDate()}` : ''}`}
          >
            {link.text}
          </Link>
        </span>
      ))}
    </nav>
  );
};

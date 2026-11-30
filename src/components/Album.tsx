import { Link } from 'react-router-dom';
import { Title } from './Title';
import { Markdown } from './Markdown';
import { File } from './File';
import { Agenda } from './Agenda';
import type { AgendaInterface, AlbumInterface, AlbumWithFiles } from '../types';
import { AdminAlbum } from './AdminAlbum';
import { HashLink } from 'react-router-hash-link';
import { getLevel } from '../services/utils';
import { Navigation } from './Navigation';

interface Props {
  albumWithFiles: AlbumWithFiles;
  currentPath: string;
  albumAgenda: AgendaInterface[];
  currentFile: string | null;
  isShowingByDate?: boolean;
  currentOpenedAlbum?: AlbumInterface;
}

export const Album = ({
  albumWithFiles,
  currentPath,
  albumAgenda,
  currentFile,
  isShowingByDate,
  currentOpenedAlbum,
}: Props) => {
  const { album, files } = albumWithFiles;
  const level = getLevel(album.path);
  const isCurrentOpenedAlbum = album.path === currentPath;
  const albumTitle = album.title ?? album.resolved?.title ?? 'NOT RESOLVED';

  return (
    <>
      <AdminAlbum albumWithFiles={albumWithFiles} />

      {isCurrentOpenedAlbum && (
        <>
          <Title level={level}>{albumTitle}</Title>

          {!isShowingByDate && <Agenda agenda={albumAgenda} />}
        </>
      )}

      {!isCurrentOpenedAlbum && (
        <>
          {!isShowingByDate && (
            <Title level={level}>
              <Link id={album.path} to={`/${album.path}`}>
                {albumTitle}
              </Link>{' '}
              <HashLink to={`#${album.path}`}>#</HashLink>
            </Title>
          )}

          {isShowingByDate && (
            <>
              {currentOpenedAlbum && (
                <Title level={getLevel(currentOpenedAlbum.path)}>
                  {currentOpenedAlbum.title ??
                    currentOpenedAlbum.resolved?.title ??
                    'NOT RESOLVED'}
                </Title>
              )}
              <Title level={3}>
                <Navigation
                  albumPath={album.path}
                  currentPath={currentPath}
                  isAlbumTitle
                  align={'left'}
                  defaultByDate={album.defaultByDate}
                />
              </Title>
            </>
          )}
        </>
      )}

      <Markdown text={album.text} />

      {files.map((file) => (
        <File
          file={file}
          key={file.url}
          isCurrent={file.filename === currentFile}
        />
      ))}
    </>
  );
};

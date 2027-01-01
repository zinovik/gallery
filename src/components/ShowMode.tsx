import { Link } from 'react-router-dom';
import {
  formatDate,
  formatDatetime,
  getDefaultByDateStartDate,
} from '../services/utils';
import { PARAMETER_DATE_RANGES, PARAMETER_TAGS } from '../constants';

interface Props {
  dateRanges: string[][] | undefined;
  currentPath: string;
}

export const ShowMode = ({ dateRanges, currentPath }: Props) => {
  if (dateRanges) {
    const params = new URLSearchParams(window.location.search);
    const tags = params.get(PARAMETER_TAGS)?.split(',');

    return (
      <>
        <div>
          <Link to={'?'}>by albums</Link> | by date
        </div>

        <div style={{ color: 'darkgray' }}>
          {dateRanges
            .map(
              ([from, to]) =>
                `${formatDatetime(from) || 'the very beginning'} - ${
                  formatDatetime(to) || 'no limit'
                }`,
            )
            .join(', ')}

          {currentPath && dateRanges.some(([from, to]) => from || to) && (
            <Link
              to={`?${PARAMETER_DATE_RANGES}=${tags ? `&${PARAMETER_TAGS}=${tags.join(',')}` : ''}`}
            >
              {' '}
              ALL
            </Link>
          )}
        </div>
      </>
    );
  }

  const dateRangesLink = currentPath
    ? ''
    : `${getDefaultByDateStartDate(2)}-${formatDate(new Date())}`;

  return (
    <div>
      by albums |{' '}
      <Link to={`?${PARAMETER_DATE_RANGES}=${dateRangesLink}`}>by date</Link>
    </div>
  );
};

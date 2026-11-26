import { Link } from 'react-router-dom';
import { formatDatetime } from '../services/utils';
import { PARAMETER_DATE_RANGES } from '../constants';

interface Props {
  dateRanges: string[][] | undefined;
  currentPath: string;
}

export const ShowMode = ({ dateRanges, currentPath }: Props) => {
  if (dateRanges) {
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
        </div>
      </>
    );
  }

  let dateRangesLink = '';

  if (!currentPath) {
    const formatDate = (date: Date): string =>
      date.toISOString().slice(0, 10).replaceAll('-', '');

    const now = new Date();

    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const threeMonthsAgo = new Date(tomorrow);
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

    dateRangesLink = `${formatDate(threeMonthsAgo)}-${formatDate(tomorrow)}`;
  }

  return (
    <div>
      by albums |{' '}
      <Link to={`?${PARAMETER_DATE_RANGES}=${dateRangesLink}`}>by date</Link>
    </div>
  );
};

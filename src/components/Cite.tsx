import { Link } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { sources, type SourceKey } from '../data/sources';

type CiteProps = {
  /** One or more source keys, rendered as "(A; B)". */
  id: SourceKey | SourceKey[];
  /** Optional page number(s) for direct quotes, e.g. "16". */
  page?: string;
};

/** In-text citation that links to the matching entry on the Sources page. */
function Cite({ id, page }: CiteProps) {
  const ids = Array.isArray(id) ? id : [id];
  return (
    <span style={{ whiteSpace: 'normal' }}>
      (
      {ids.map((key, i) => (
        <span key={key}>
          {i > 0 && '; '}
          <Link
            asChild
            display="inline"
            color="muted"
            textDecoration="underline"
            textDecorationColor="line"
            textUnderlineOffset="3px"
            _hover={{ color: 'accent', textDecorationColor: 'accent' }}
          >
            <RouterLink to={`/sources?s=${key}`}>
              {sources[key].short}
              {page && i === ids.length - 1 ? `:${page}` : ''}
            </RouterLink>
          </Link>
        </span>
      ))}
      )
    </span>
  );
}

export default Cite;

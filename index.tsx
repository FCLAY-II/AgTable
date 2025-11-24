import type { ReactElement } from 'react';
import { useEffect, useState } from 'react';
import AnimateHeight from 'react-animate-height';

import type { AnimateDetailWrapperTypes } from 'components/complex/AgDataGrid/types';

import s from '../../AgDataGrid.module.scss';

export const AnimateDetailWrapper = ({
  children,
}: AnimateDetailWrapperTypes): ReactElement => {
  const [height, setHeight] = useState<number | 'auto'>(0);

  useEffect(() => {
    setHeight('auto');
  }, []);

  return (
    <AnimateHeight duration={400} height={height}>
      <div className={s.detailRowWrapper}>{children}</div>
    </AnimateHeight>
  );
};

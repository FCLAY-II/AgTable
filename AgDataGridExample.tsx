/* eslint-disable @cspell/spellchecker */
import ALink from '@a3/chameleon/src/components/basic/ALink';
import Alert from '@a3/chameleon/src/components/basic/Alert';
import Checkbox from '@a3/chameleon/src/components/basic/Checkbox';
import {
  BodyM,
  Caption1,
  H1,
  Subtitle1,
  Subtitle2,
} from '@a3/chameleon/src/components/basic/Typography';
import {
  Tab,
  TabContext,
  TabList,
  TabPanel,
} from '@a3/chameleon/src/components/complex/Tabs';
import type { TabTypes } from '@a3/chameleon/src/components/complex/Tabs/types';
import type { ReactElement, ReactNode } from 'react';
import React, { useState } from 'react';

import type { PropsLibraryTypes } from 'constants/libraryComponents/types';
import pageUrls from 'constants/pagesUrls';

import BlockSpreader from 'components/basic/BlockSpreader';
import AgDataGridRowExpand from 'components/complex/AgDataGrid/components/AgDataGridRowExpand';
import AgDataGrid from 'components/complex/AgDataGrid/index';
import { agColumnApps } from 'components/pagesComponents/AdminPages/AdminAppsPage/constants';

import type { ViewAppListTypes } from 'redux-store/slices/admin/types';

export const AgDataGridExample = (): ReactElement => {
  const propsDescription: PropsLibraryTypes = {
    rows: 'Ряды данные с API',
    columns:
      'Колонки их наименование и настройки (ключ поля - Filed и HeaderName - то что отображаем )',
    isLoading: 'Состояние загрузки',
    height: 'Высота таблицы',
    rowHeight: 'Высота ряда в таблице',
    emptyTitle: 'Заголовок для заглушки, если данных нет',
    emptyMessage: 'Текст для заглушки, если данных нет',
    loadMore: 'Санка чтобы получить данные с API',
    onSortChange: 'Событие для серверной сортировки',
    getRenderControlsHref: 'Для отображениея контрола в последней колонки',
    isServerSort:
      'Буля для включения/отключения серверной сортировки(на стенде работает локальная сортировка, можно кликать на Номер заявки или дату чтобы увидеть стрелки)',
    enableRowDetail:
      'Булевое значение (нужна ли нам таблица с раскрытием ряда)',
    rowDetailContent: 'Контент который рендерим в раскрытом ряду',
  };
  const keys = Object.keys(propsDescription);
  const [mode, setMode] = useState<'default' | 'loading' | 'empty'>('default');
  const agRows = [
    {
      application_io: 'ПУ000666',
      companyInformation: 'ООО "Стенд компонентов"',
      contactInformation: 'example@a-3.ru',
      id: 'dddddd31e1ejkda1',
      update_dt: '08.08.2025',
      insert_dt: '08.08.2025',
      status: 'AT_SIGNING',
    },
    {
      application_io: 'ПУ000667',
      companyInformation: 'ООО "Стенд компонентов"',
      contactInformation: 'example@a-3.ru',
      id: 'dddddd31e1ejkda2',
      update_dt: '09.08.2025',
      insert_dt: '09.08.2025',
      status: 'AT_SIGNING',
    },
    {
      application_io: 'ПУ000668',
      companyInformation: 'ООО "Стенд компонентов"',
      contactInformation: 'example@a-3.ru',
      id: 'dddddd31e1ejkda3',
      update_dt: '10.08.2025',
      insert_dt: '10.08.2025',
      status: 'AT_SIGNING',
    },
    {
      application_io: 'ПУ000669',
      companyInformation: 'ООО "Стенд компонентов"',
      contactInformation: 'example@a-3.ru',
      id: 'dddddd31e1ejkda4',
      update_dt: '11.08.2025',
      insert_dt: '11.08.2025',
      status: 'AT_SIGNING',
    },
    {
      application_io: 'ПУ000670',
      companyInformation: 'ООО "Стенд компонентов"',
      contactInformation: 'example@a-3.ru',
      id: 'dddddd31e1ejkda5',
      update_dt: '12.08.2025',
      insert_dt: '12.08.2025',
      status: 'AT_SIGNING',
    },
    {
      application_io: 'ПУ000671',
      companyInformation: 'ООО "Стенд компонентов"',
      contactInformation: 'example@a-3.ru',
      id: 'dddddd31e1ejkda555',
      update_dt: '13.08.2025',
      insert_dt: '13.08.2025',
      status: 'AT_SIGNING',
    },
    {
      application_io: 'ПУ000672',
      companyInformation: 'ООО "Стенд компонентов"',
      contactInformation: 'example@a-3.ru',
      id: 'dddddd31e1ejkda66',
      update_dt: '14.08.2025',
      insert_dt: '14.08.2025',
      status: 'AT_SIGNING',
    },
    {
      application_io: 'ПУ000673',
      companyInformation: 'ООО "Стенд компонентов"',
      contactInformation: 'example@a-3.ru',
      id: 'dddddd31e1ejkda66',
      update_dt: '15.08.2025',
      insert_dt: '15.08.2025',
      status: 'AT_SIGNING',
    },
    {
      application_io: 'ПУ000674',
      companyInformation: 'ООО "Стенд компонентов"',
      contactInformation: 'example@a-3.ru',
      id: 'dddddd31e1ejkda66',
      update_dt: '16.08.2025',
      insert_dt: '16.08.2025',
      status: 'AT_SIGNING',
    },
    {
      application_io: 'ПУ000675',
      companyInformation: 'ООО "Стенд компонентов"',
      contactInformation: 'example@a-3.ru',
      id: 'dddddd31e1ejkda66',
      update_dt: '17.08.2025',
      insert_dt: '17.08.2025',
      status: 'AT_SIGNING',
    },
    {
      application_io: 'ПУ000676',
      companyInformation: 'ООО "Стенд компонентов"',
      contactInformation: 'example@a-3.ru',
      id: 'dddddd31e1ejkda66',
      update_dt: '18.08.2025',
      insert_dt: '18.08.2025',
      status: 'AT_SIGNING',
    },
  ];
  const rows = mode === 'default' ? agRows : [];
  const isLoading = mode === 'loading' && rows.length === 0;
  const [tabsValue, setTabsValue] = useState<TabTypes['value']>('basic');
  const buildRowObject = (row: ViewAppListTypes): Record<string, ReactNode> =>
    Object.entries(row).reduce<Record<string, ReactNode>>(
      (accumulator, [key, value]) => {
        if (value === null || value === undefined || value === '') {
          return accumulator;
        }

        return {
          ...accumulator,
          [key]: String(value),
        };
      },
      {},
    );

  const RowExpandContent = ({
    row,
  }: {
    row: ViewAppListTypes;
  }): ReactElement => {
    const rowObject = buildRowObject(row);

    return <BlockSpreader object={rowObject} isLoadingInfo={isLoading} />;
  };

  return (
    <>
      <H1 className="g-col-12 mb-3">AgDataGrid</H1>
      <div className="g-col-12">
        <ALink href={pageUrls.ce.main}>Components</ALink>
      </div>
      <BodyM className="g-col-12 mt-4">
        Таблица для отображения данных, на базе удобного решения -{' '}
        <ALink href="https://www.ag-grid.com/">AgGrid</ALink>. <br /> В
        документации есть много тутуриалов и примеров по стилизации, так же
        конструктор где можно играться со стилими и копировать сразу код для
        этих стилей
        <br />
        <ALink href="https://www.ag-grid.com/theme-builder/">Конструктор</ALink>
        .
      </BodyM>
      <Subtitle1 className="g-col-12 mb-2 mt-4">PropsComponent:</Subtitle1>
      <Alert className="g-col-12 mb-4">
        {keys.map(name => (
          <div key={name} className="wrapperAlertProps">
            <Subtitle2>{name}:</Subtitle2>
            <Caption1>{propsDescription[name]}</Caption1>
          </div>
        ))}
      </Alert>
      <div className="g-col-12 mb-2 mt-4">
        <TabContext value={tabsValue}>
          <TabList id="contractByIdPage" onChange={setTabsValue}>
            <Tab value="basic" label="Стандартная таблица" />
            <Tab value="expandRow" label="С раскрытием ряда" />
          </TabList>
          <Checkbox
            className="g-col-12"
            id="check-loading"
            name="loading"
            labelText="Показать загрузку (скелетон)"
            checked={mode === 'loading'}
            onChange={checked => {
              setMode(checked ? 'loading' : 'default');
            }}
          />

          <Checkbox
            className="g-col-12 mt-8"
            id="check-empty"
            name="empty"
            labelText="Показать пустую страницу"
            checked={mode === 'empty'}
            onChange={checked => {
              setMode(checked ? 'empty' : 'default');
            }}
          />
          <TabPanel value="basic">
            <AgDataGrid
              columns={agColumnApps}
              rows={rows}
              isLoading={isLoading}
              total={agRows.length}
              getRenderControlsHref={() => pageUrls.ce.main}
              isServerSort={false}
            />
            <div className="g-col-12" style={{ height: 100 }} />
          </TabPanel>
          <TabPanel value="expandRow">
            <AgDataGridRowExpand
              columns={agColumnApps}
              rows={rows}
              isLoading={isLoading}
              total={agRows.length}
              isServerSort={false}
              rowDetailContent={({ row }) => <RowExpandContent row={row} />}
            />
            <div className="g-col-12" style={{ height: 100 }} />
          </TabPanel>
        </TabContext>
      </div>
    </>
  );
};

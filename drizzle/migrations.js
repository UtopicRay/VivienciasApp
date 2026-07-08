// This file is required for Expo/React Native SQLite migrations - https://orm.drizzle.team/quick-sqlite/expo

import m0000 from './20260708152104_dapper_slyde/migration.sql';

export default {
  journal: {
    entries: [
      {
        idx: 0,
        when: Date.now(),
        tag: "20260708152104_dapper_slyde",
        breakpoints: true,
      },
    ],
  },
  migrations: {
    "20260708152104_dapper_slyde": m0000,
  },
};

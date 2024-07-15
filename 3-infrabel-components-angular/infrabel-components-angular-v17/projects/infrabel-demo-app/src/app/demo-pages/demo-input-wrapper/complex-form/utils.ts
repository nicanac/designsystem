export enum FrontTrainType {
  NONE = 'None',
  PASSENGER = 'passenger',
  MERCHANDISE = 'merchandise',
  BOTH = 'both',
  Passenger = 'Passenger',
}

export enum TrainType {
  'None',
  'Passenger',
  'Merchandise',
  'Both',
}

export enum TrainCharSetKey {
  TRACTION = 'traction',
  SPEED = 'speed',
  WEIGHT = 'weight',
  LENGTH = 'length',
  TRAIN_CLASS = 'trainClass',
  BRAKING = 'brakingGratingType',
  DANGEROUS_GOODS = 'dangerousGoods',
  CUSTOMER_NAME = 'customerName',
  REMARKS = 'remarks',
  C1 = 'c1',
  P1 = 'p1',
  C2 = 'c2',
  P2 = 'p2',
  TRACTION_OPERATOR = 'tractionOperatorRailwayEntityId',
  PREFERRED_TRAIN_NUMBER = 'preferredTrainNumber',
  MAX_PROFILE = 'maxProfile',
}

export enum PathCharSetKey {
  COMMERCIAL_TYPE = 'commercialType',
  TRAIN_TYPE = 'trainTypePav',
  SPEED = 'speed',
  LENGTH = 'length',
  TONNAGE = 'tonnage',
  MOTOR_TYPE = 'motorType',
  BRAKING = 'brakingGratingType',
  FROM_DATE = 'fromDate',
  TO_DATE = 'toDate',
  MAX_PROFILE = 'maxProfile',
}

export type TrainCharSetKeyType = keyof typeof TrainCharSetKey;

export const sbItems = [
  {
    trainId: 8455522,
    pathCharacteristicSet: {
      commercialType: 'P4-24',
      speed: 90,
      tonnage: 1000,
      length: 580,
      motorType: '28',
      brakingGratingType: 'G',
      trainTypePav: 2,
      fromDate: '2023-12-09T23:00:00+00:00',
      toDate: '2024-12-13T23:00:00+00:00',
      maxProfile: 'C70 P70 C400 P400',
    },
    trainCharacteristicSet: {
      traction: '',
      speed: 90,
      weight: 0,
      length: 500,
      trainClass: 0,
      brakingGratingType: '',
      dangerousGoods: true,
      customerName: 'Some customer',
      remarks: '',
      c1: 0,
      p1: 0,
      c2: 0,
      p2: 0,
      tractionOperatorRailwayEntityId: 0,
      preferredTrainNumber: 0,
      maxProfile: '',
    },
    availablePathDates: [
      {
        availablePathDate: '2024-07-25T23:00:00+00:00',
        pathDateId: '9877fc72-594f-47ea-8ea3-efd318ddc8b2',
      },
      {
        availablePathDate: '2024-07-24T23:00:00+00:00',
        pathDateId: 'bd2d48d0-48ba-436a-ba36-19b7355004d0',
      },
    ],
    selectedInTrainStop: {
      ptcarId: 7,
      ptcarLabel: 'AALST-OOST',
      outTime: '12:22',
    },
    selectedOutTrainStop: {
      ptcarId: 982,
      ptcarLabel: 'QUEVY',
      inTime: '14:15',
      outTime: '14:15',
    },
    isValid: false,
    isAtLeastPartiallyFilled: true,
    frontAvailablePathDates: [
      {
        availablePathDate: '2024-07-25T23:00:00+00:00',
        pathDateId: '9877fc72-594f-47ea-8ea3-efd318ddc8b2',
        frontAvailablePathDate: '2024-07-25T22:00:00.000Z',
        isAtLeastPartFilled: true,
        trainCharacteristicSet: {
          traction: '',
          speed: 100,
          weight: 100,
          length: 0,
          trainClass: 3,
          brakingGratingType: '',
          dangerousGoods: false,
          customerName: '',
          remarks: '',
          c1: 0,
          p1: 0,
          c2: 0,
          p2: 0,
          tractionOperatorRailwayEntityId: 0,
          preferredTrainNumber: 0,
          maxProfile: '',
        },
        frontTrainCharacteristicSet: {
          traction: {
            key: 'traction',
            value: '',
          },
          speed: {
            key: 'speed',
            value: 100,
            unit: 'kmh',
          },
          weight: {
            key: 'weight',
            value: 150,
            unit: 't',
          },
          length: {
            key: 'length',
            value: 200,
            unit: 'm',
          },
          trainClass: {
            key: 'trainClass',
            value: 'trainCharacteristics.trainClasses.None',
          },
          brakingGratingType: {
            key: 'brakingGratingType',
            value: '',
          },
          dangerousGoods: {
            key: 'dangerousGoods',
            value: false,
          },
          customerName: {
            key: 'customerName',
            value: '',
          },
          remarks: {
            key: 'remarks',
            value: '',
          },
          c1: {
            key: 'c1',
            value: 0,
          },
          p1: {
            key: 'p1',
            value: 0,
          },
          c2: {
            key: 'c2',
            value: 0,
          },
          p2: {
            key: 'p2',
            value: 0,
          },
          tractionOperatorRailwayEntityId: {
            key: 'tractionOperatorRailwayEntityId',
            value: 0,
          },
          preferredTrainNumber: {
            key: 'preferredTrainNumber',
            value: 0,
          },
          maxProfile: {
            key: 'maxProfile',
            value: '',
          },
        },
        isValid: false,
      },
      {
        availablePathDate: '2024-07-24T23:00:00+00:00',
        pathDateId: 'bd2d48d0-48ba-436a-ba36-19b7355004d0',
        frontAvailablePathDate: '2024-07-24T22:00:00.000Z',
        isAtLeastPartFilled: true,
        trainCharacteristicSet: {
          traction: '',
          speed: 120,
          weight: 80,
          length: 0,
          trainClass: 0,
          brakingGratingType: '',
          dangerousGoods: false,
          customerName: '',
          remarks: '',
          c1: 0,
          p1: 0,
          c2: 0,
          p2: 0,
          tractionOperatorRailwayEntityId: 0,
          preferredTrainNumber: 0,
          maxProfile: '',
        },
        frontTrainCharacteristicSet: {
          traction: {
            key: 'traction',
            value: '',
          },
          speed: {
            key: 'speed',
            value: 120,
            unit: 'kmh',
          },
          weight: {
            key: 'weight',
            value: 0,
            unit: 't',
          },
          length: {
            key: 'length',
            value: 0,
            unit: 'm',
          },
          trainClass: {
            key: 'trainClass',
            value: 'trainCharacteristics.trainClasses.None',
          },
          brakingGratingType: {
            key: 'brakingGratingType',
            value: '',
          },
          dangerousGoods: {
            key: 'dangerousGoods',
            value: false,
          },
          customerName: {
            key: 'customerName',
            value: '',
          },
          remarks: {
            key: 'remarks',
            value: '',
          },
          c1: {
            key: 'c1',
            value: 0,
          },
          p1: {
            key: 'p1',
            value: 0,
          },
          c2: {
            key: 'c2',
            value: 0,
          },
          p2: {
            key: 'p2',
            value: 0,
          },
          tractionOperatorRailwayEntityId: {
            key: 'tractionOperatorRailwayEntityId',
            value: 0,
          },
          preferredTrainNumber: {
            key: 'preferredTrainNumber',
            value: 0,
          },
          maxProfile: {
            key: 'maxProfile',
            value: '',
          },
        },
        isValid: false,
      },
    ],
    frontTimeStampsFilters: [1721948400000, 1721862000000],
    frontId: '8455522-7-982',
    maxSpeed: 120,
    maxWeightWarning: 1000,
    maxWeight: 5000,
    maxLength: 580,
    maxC1: 70,
    maxP1: 70,
    maxC2: 400,
    maxP2: 400,
    frontPathCharacteristicSet: {
      speed: {
        key: 'speed',
        value: 90,
        unit: 'kmh',
      },
      tonnage: {
        key: 'tonnage',
        value: 1000,
        unit: 't',
      },
      length: {
        key: 'length',
        value: 580,
        unit: 'm',
      },
      motorType: {
        key: 'motorType',
        value: '28',
      },
      brakingGratingType: {
        key: 'brakingGratingType',
        value: 'G',
      },
      trainTypePav: {
        key: 'trainTypePav',
        value: 'merchandise',
      },
      fromDate: {
        key: 'fromDate',
        value: '2023-12-09T23:00:00.000Z',
      },
      toDate: {
        key: 'toDate',
        value: '2024-12-13T23:00:00.000Z',
      },
      maxProfile: {
        key: 'maxProfile',
        value: 'C70 P70 C400 P400',
      },
    },
    frontTrainCharacteristicSet: {
      traction: {
        key: 'traction',
        value: '',
      },
      speed: {
        key: 'speed',
        value: 0,
        unit: 'kmh',
      },
      weight: {
        key: 'weight',
        value: 0,
        unit: 't',
      },
      length: {
        key: 'length',
        value: 0,
        unit: 'm',
      },
      trainClass: {
        key: 'trainClass',
        value: 'trainCharacteristics.trainClasses.None',
      },
      brakingGratingType: {
        key: 'brakingGratingType',
        value: '',
      },
      dangerousGoods: {
        key: 'dangerousGoods',
        value: false,
      },
      customerName: {
        key: 'customerName',
        value: '',
      },
      remarks: {
        key: 'remarks',
        value: '',
      },
      c1: {
        key: 'c1',
        value: 0,
      },
      p1: {
        key: 'p1',
        value: 0,
      },
      c2: {
        key: 'c2',
        value: 0,
      },
      p2: {
        key: 'p2',
        value: 0,
      },
      tractionOperatorRailwayEntityId: {
        key: 'tractionOperatorRailwayEntityId',
        value: 0,
      },
      preferredTrainNumber: {
        key: 'preferredTrainNumber',
        value: 0,
      },
      maxProfile: {
        key: 'maxProfile',
        value: '',
      },
    },
    from: {
      ptcarId: 7,
      ptcarLabel: 'AALST-OOST',
      outTime: '12:22',
    },
    to: {
      ptcarId: 982,
      ptcarLabel: 'QUEVY',
      inTime: '14:15',
      outTime: '14:15',
    },
    loadingStatus: 'success',
    hasLoadingError: false,
    origin: '7',
    destination: '982',
  },
  {
    trainId: 9893386,
    pathCharacteristicSet: {
      commercialType: 'P5-24',
      speed: 90,
      tonnage: 1800,
      length: 500,
      motorType: 'TRAXX',
      brakingGratingType: 'G',
      trainTypePav: 2,
      fromDate: '2024-04-14T22:00:00+00:00',
      toDate: '2024-12-13T23:00:00+00:00',
      maxProfile: 'C70 P70 C400 P400',
    },
    trainCharacteristicSet: {
      traction: '',
      speed: 100,
      weight: 450,
      length: 0,
      trainClass: 3,
      brakingGratingType: '',
      dangerousGoods: false,
      customerName: '',
      remarks: '',
      c1: 0,
      p1: 0,
      c2: 90,
      p2: 0,
      tractionOperatorRailwayEntityId: 0,
      preferredTrainNumber: 0,
      maxProfile: '',
    },
    availablePathDates: [
      {
        availablePathDate: '2024-07-26T23:00:00+00:00',
        pathDateId: '8ebf5f5e-0bbb-4aa3-89c0-abcc7e38fdf7',
      },
    ],
    selectedInTrainStop: {
      ptcarId: 96,
      ptcarLabel: 'ANTWERPEN-D.S.-RHODESIE',
      outTime: '18:15',
    },
    selectedOutTrainStop: {
      ptcarId: 982,
      ptcarLabel: 'QUEVY',
      inTime: '21:05',
      outTime: '21:05',
    },
    isValid: false,
    isAtLeastPartiallyFilled: true,
    frontAvailablePathDates: [
      {
        availablePathDate: '2024-07-26T23:00:00+00:00',
        pathDateId: '8ebf5f5e-0bbb-4aa3-89c0-abcc7e38fdf7',
        frontAvailablePathDate: '2024-07-26T22:00:00.000Z',
        isAtLeastPartFilled: true,
        trainCharacteristicSet: {
          traction: '',
          speed: 100,
          weight: 0,
          length: 200,
          trainClass: 0,
          brakingGratingType: '',
          dangerousGoods: false,
          customerName: '',
          remarks: '',
          c1: 0,
          p1: 0,
          c2: 0,
          p2: 0,
          tractionOperatorRailwayEntityId: 0,
          preferredTrainNumber: 0,
          maxProfile: '',
        },
        frontTrainCharacteristicSet: {
          traction: {
            key: 'traction',
            value: '',
          },
          speed: {
            key: 'speed',
            value: 0,
            unit: 'kmh',
          },
          weight: {
            key: 'weight',
            value: 0,
            unit: 't',
          },
          length: {
            key: 'length',
            value: 0,
            unit: 'm',
          },
          trainClass: {
            key: 'trainClass',
            value: 'trainCharacteristics.trainClasses.None',
          },
          brakingGratingType: {
            key: 'brakingGratingType',
            value: '',
          },
          dangerousGoods: {
            key: 'dangerousGoods',
            value: false,
          },
          customerName: {
            key: 'customerName',
            value: '',
          },
          remarks: {
            key: 'remarks',
            value: '',
          },
          c1: {
            key: 'c1',
            value: 0,
          },
          p1: {
            key: 'p1',
            value: 0,
          },
          c2: {
            key: 'c2',
            value: 0,
          },
          p2: {
            key: 'p2',
            value: 0,
          },
          tractionOperatorRailwayEntityId: {
            key: 'tractionOperatorRailwayEntityId',
            value: 0,
          },
          preferredTrainNumber: {
            key: 'preferredTrainNumber',
            value: 0,
          },
          maxProfile: {
            key: 'maxProfile',
            value: '',
          },
        },
        isValid: false,
      },
    ],
    frontTimeStampsFilters: [1722034800000],
    frontId: '9893386-96-982',
    maxSpeed: 120,
    maxWeightWarning: 1800,
    maxWeight: 5000,
    maxLength: 500,
    maxC1: 70,
    maxP1: 70,
    maxC2: 400,
    maxP2: 400,
    frontPathCharacteristicSet: {
      speed: {
        key: 'speed',
        value: 90,
        unit: 'kmh',
      },
      tonnage: {
        key: 'tonnage',
        value: 1800,
        unit: 't',
      },
      length: {
        key: 'length',
        value: 500,
        unit: 'm',
      },
      motorType: {
        key: 'motorType',
        value: 'TRAXX',
      },
      brakingGratingType: {
        key: 'brakingGratingType',
        value: 'G',
      },
      trainTypePav: {
        key: 'trainTypePav',
        value: 'merchandise',
      },
      fromDate: {
        key: 'fromDate',
        value: '2024-04-14T22:00:00.000Z',
      },
      toDate: {
        key: 'toDate',
        value: '2024-12-13T23:00:00.000Z',
      },
      maxProfile: {
        key: 'maxProfile',
        value: 'C70 P70 C400 P400',
      },
    },
    frontTrainCharacteristicSet: {
      traction: {
        key: 'traction',
        value: '',
      },
      speed: {
        key: 'speed',
        value: 100,
        unit: 'kmh',
      },
      weight: {
        key: 'weight',
        value: 0,
        unit: 't',
      },
      length: {
        key: 'length',
        value: 0,
        unit: 'm',
      },
      trainClass: {
        key: 'trainClass',
        value: 'trainCharacteristics.trainClasses.None',
      },
      brakingGratingType: {
        key: 'brakingGratingType',
        value: '',
      },
      dangerousGoods: {
        key: 'dangerousGoods',
        value: false,
      },
      customerName: {
        key: 'customerName',
        value: '',
      },
      remarks: {
        key: 'remarks',
        value: '',
      },
      c1: {
        key: 'c1',
        value: 0,
      },
      p1: {
        key: 'p1',
        value: 0,
      },
      c2: {
        key: 'c2',
        value: 0,
      },
      p2: {
        key: 'p2',
        value: 0,
      },
      tractionOperatorRailwayEntityId: {
        key: 'tractionOperatorRailwayEntityId',
        value: 0,
      },
      preferredTrainNumber: {
        key: 'preferredTrainNumber',
        value: 0,
      },
      maxProfile: {
        key: 'maxProfile',
        value: '',
      },
    },
    from: {
      ptcarId: 96,
      ptcarLabel: 'ANTWERPEN-D.S.-RHODESIE',
      outTime: '18:15',
    },
    to: {
      ptcarId: 982,
      ptcarLabel: 'QUEVY',
      inTime: '21:05',
      outTime: '21:05',
    },
    loadingStatus: 'success',
    hasLoadingError: false,
    origin: '96',
    destination: '982',
  },
];

export enum TrainClass {
  None,
  Empty,
  Loaded,
  Diffused,
  Combined,
  WithTravelers,
  WithoutTravelers,
  StaffTrain,
}

export enum FrontTrainClass {
  NONE = 'None',
  EMPTY = 'Empty',
  LOADED = 'Loaded',
  DIFFUSED = 'Diffused',
  COMBINED = 'Combined',
  WITH_TRAVELERS = 'WithTravelers',
  WITHOUT_TRAVELERS = 'WithoutTravelers',
  STAFF_TRAIN = 'StaffTrain',
}

export type TrainClassKey = keyof typeof TrainClass;

export const getRequired = (trainChars: any, userHasLicense: boolean) => {
  const req: Record<TrainCharSetKey, boolean> = {
    [TrainCharSetKey.TRACTION]: true,
    [TrainCharSetKey.TRAIN_CLASS]: true,
    [TrainCharSetKey.BRAKING]: true,
    [TrainCharSetKey.SPEED]: true,
    [TrainCharSetKey.LENGTH]: true,
    [TrainCharSetKey.WEIGHT]: true,
    [TrainCharSetKey.CUSTOMER_NAME]: false,
    [TrainCharSetKey.PREFERRED_TRAIN_NUMBER]: false,
    [TrainCharSetKey.MAX_PROFILE]: false,
    [TrainCharSetKey.REMARKS]: false,
    [TrainCharSetKey.DANGEROUS_GOODS]: false,
    [TrainCharSetKey.TRACTION_OPERATOR]: !userHasLicense,
    [TrainCharSetKey.C1]:
      trainChars[TrainCharSetKey.TRAIN_CLASS] === TrainClass.Combined,
    [TrainCharSetKey.P1]:
      trainChars[TrainCharSetKey.TRAIN_CLASS] === TrainClass.Combined,
    [TrainCharSetKey.C2]:
      trainChars[TrainCharSetKey.TRAIN_CLASS] === TrainClass.Combined,
    [TrainCharSetKey.P2]:
      trainChars[TrainCharSetKey.TRAIN_CLASS] === TrainClass.Combined,
  };

  return req;
};
export const getDefaultBrakingValue = (
  filteredbrakingOptions: string[],
  sbItem: any,
  speedFieldValue: number,
): string => {
  let def = sbItem.pathCharacteristicSet.brakingGratingType as string;

  const cCharSpeed = speedFieldValue
    ? speedFieldValue
    : (sbItem.frontTrainCharacteristicSet[TrainCharSetKey.SPEED]
        .value as number);
  const speed = Math.max(
    sbItem.frontPathCharacteristicSet[PathCharSetKey.SPEED].value as number,
    cCharSpeed,
  ).toString();
  const isFreight =
    sbItem.frontPathCharacteristicSet[PathCharSetKey.TRAIN_TYPE].value ===
    FrontTrainType.MERCHANDISE;
  if (isFreight) {
    def = filteredbrakingOptions.find((option) => option === `${def}${speed}`);

    if (!def)
      def = filteredbrakingOptions.find((option) => option.includes(speed));
  }

  return def;
};

export const brakingOptions: string[] = [
  'P90',
  'P100',
  'P120',
  'G60',
  'G80',
  'G90',
  'G100',
];

export const objectEquals = (...objects: any) =>
  objects.every(
    (obj: any) => JSON.stringify(obj) === JSON.stringify(objects[0]),
  );

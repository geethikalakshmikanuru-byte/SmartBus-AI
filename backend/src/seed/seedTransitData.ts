
import mongoose from 'mongoose'

import {
  connectDatabase,
  disconnectDatabase,
} from '../config/database'

import Stop from '../models/Stop'
import Route from '../models/Route'
import Bus from '../models/Bus'
import Schedule from '../models/Schedule'

const CITY = 'Vijayawada'

/*
 * DEMO DATA NOTICE:
 * - Bus identifiers and schedules below are fictional demo records.
 * - No live APSRTC bus allocation or timetable is represented.
 * - Coordinates are intentionally omitted until verified.
 * - Route distance and duration are placeholders, not measured values.
 */

const stopNames = [
  'Ibrahimpatnam',
  'Kummaripalem',
  'KR Market',
  'Railway Station',
  'Bundar Road',
  'Benz Circle',
  'Patamata',
  'Autonagar Gate',
  'Poranki',
  'Gollapudi',
  'Bhavanipuram',
  'Kanuru',
  'Kankipadu',
  'PNBS',
  'Lenin Center',
  'Besant Road',
  'Sitarampuram',
  'Machavaram',
  'Gunadala',
  'Ramavarappadu',
  'Kabela',
  'Pushpa Hotel',
  'Gurunanak Colony',
  'Milk Project',
  'HB Colony',
  'Tadigadapa',
  'Eluru Road',
]


/*
 * FICTIONAL DEMO COORDINATES:
 * These are illustrative map positions, not verified bus-stop
 * coordinates or actual GPS readings.
 */
const stopCoordinates: Record<
  string,
  { latitude: number; longitude: number }
> = {
  'Ibrahimpatnam': { latitude: 16.5800, longitude: 80.5500 },
  'Kummaripalem': { latitude: 16.5400, longitude: 80.6000 },
  'KR Market': { latitude: 16.5200, longitude: 80.6200 },
  'Railway Station': { latitude: 16.5200, longitude: 80.6100 },
  'Bundar Road': { latitude: 16.5100, longitude: 80.6300 },
  'Benz Circle': { latitude: 16.5000, longitude: 80.6400 },
  'Patamata': { latitude: 16.5000, longitude: 80.6500 },
  'Autonagar Gate': { latitude: 16.4900, longitude: 80.6700 },
  'Poranki': { latitude: 16.4800, longitude: 80.6900 },
  'Gollapudi': { latitude: 16.5500, longitude: 80.5900 },
  'Bhavanipuram': { latitude: 16.5300, longitude: 80.6000 },
  'Kanuru': { latitude: 16.4900, longitude: 80.6600 },
  'Kankipadu': { latitude: 16.4500, longitude: 80.7800 },
  'PNBS': { latitude: 16.5100, longitude: 80.6200 },
  'Lenin Center': { latitude: 16.5200, longitude: 80.6200 },
  'Besant Road': { latitude: 16.5200, longitude: 80.6300 },
  'Sitarampuram': { latitude: 16.5300, longitude: 80.6300 },
  'Machavaram': { latitude: 16.5400, longitude: 80.6300 },
  'Gunadala': { latitude: 16.5500, longitude: 80.6400 },
  'Ramavarappadu': { latitude: 16.5600, longitude: 80.6600 },
  'Kabela': { latitude: 16.5300, longitude: 80.6100 },
  'Pushpa Hotel': { latitude: 16.5100, longitude: 80.6400 },
  'Gurunanak Colony': { latitude: 16.4900, longitude: 80.6500 },
  'Milk Project': { latitude: 16.5400, longitude: 80.6100 },
  'HB Colony': { latitude: 16.5500, longitude: 80.6200 },
  'Tadigadapa': { latitude: 16.4700, longitude: 80.6800 },
  'Eluru Road': { latitude: 16.5200, longitude: 80.6100 },
}


const routeDefinitions = [
  {
    routeNumber: '1',
    routeName: 'Ibrahimpatnam - Poranki',
    startPoint: 'Ibrahimpatnam',
    endPoint: 'Poranki',
    stops: [
      'Ibrahimpatnam',
      'Kummaripalem',
      'KR Market',
      'Railway Station',
      'Bundar Road',
      'Benz Circle',
      'Patamata',
      'Autonagar Gate',
      'Poranki',
    ],
  },
  {
    routeNumber: '1G',
    routeName: 'Gollapudi - Kankipadu',
    startPoint: 'Gollapudi',
    endPoint: 'Kankipadu',
    stops: [
      'Gollapudi',
      'Bhavanipuram',
      'Railway Station',
      'Benz Circle',
      'Patamata',
      'Kanuru',
      'Poranki',
      'Kankipadu',
    ],
  },
  {
    routeNumber: '2',
    routeName: 'KR Market - Ramavarappadu',
    startPoint: 'KR Market',
    endPoint: 'Ramavarappadu',
    stops: [
      'KR Market',
      'PNBS',
      'Lenin Center',
      'Besant Road',
      'Sitarampuram',
      'Machavaram',
      'Gunadala',
      'Ramavarappadu',
    ],
  },
  {
    routeNumber: '5',
    routeName: 'Kabela - Autonagar',
    startPoint: 'Kabela',
    endPoint: 'Autonagar',
    stops: [
      'Kabela',
      'PNBS',
      'Besant Road',
      'Pushpa Hotel',
      'Benz Circle',
      'Autonagar Gate',
    ],
  },
  {
    routeNumber: '5G',
    routeName: 'KR Market - Autonagar',
    startPoint: 'KR Market',
    endPoint: 'Autonagar',
    stops: [
      'KR Market',
      'PNBS',
      'Besant Road',
      'Pushpa Hotel',
      'Gurunanak Colony',
      'Autonagar Gate',
    ],
  },
  {
    routeNumber: '31',
    routeName: 'Milk Project - Autonagar',
    startPoint: 'Milk Project',
    endPoint: 'Autonagar',
    stops: [
      'Milk Project',
      'KR Market',
      'PNBS',
      'Bundar Road',
      'Benz Circle',
      'Patamata',
      'Autonagar Gate',
    ],
  },
  {
    routeNumber: '31A',
    routeName: 'HB Colony - Autonagar',
    startPoint: 'HB Colony',
    endPoint: 'Autonagar',
    stops: [
      'HB Colony',
      'KR Market',
      'PNBS',
      'Bundar Road',
      'Benz Circle',
      'Patamata',
      'Autonagar Gate',
    ],
  },
  {
    routeNumber: '31H',
    routeName: 'HB Colony - Tadigadapa',
    startPoint: 'HB Colony',
    endPoint: 'Tadigadapa',
    stops: [
      'HB Colony',
      'KR Market',
      'PNBS',
      'Bundar Road',
      'Benz Circle',
      'Patamata',
      'Tadigadapa',
    ],
  },
  {
    routeNumber: '54',
    routeName: 'PNBS - Autonagar',
    startPoint: 'PNBS',
    endPoint: 'Autonagar',
    stops: [
      'PNBS',
      'Eluru Road',
      'Benz Circle',
      'Autonagar Gate',
    ],
  },
  {
    routeNumber: '55S',
    routeName: 'Kanuru - Railway Station',
    startPoint: 'Kanuru',
    endPoint: 'Railway Station',
    stops: [
      'Kanuru',
      'Patamata',
      'Benz Circle',
      'Railway Station',
    ],
  },
  {
    routeNumber: '99',
    routeName: 'Railway Station - Poranki / Kankipadu',
    startPoint: 'Railway Station',
    endPoint: 'Kankipadu',
    stops: [
      'Railway Station',
      'Benz Circle',
      'Patamata',
      'Poranki',
      'Kankipadu',
    ],
  },
]

async function seedTransitData(): Promise<void> {
  await connectDatabase()

  console.log('Starting SmartBus AI demo data seeding...')

  const stopIdMap = new Map<string, mongoose.Types.ObjectId>()

  // 1. Create or update bus stops.
  for (const name of stopNames) {
    const stop = await Stop.findOneAndUpdate(
      { name, city: CITY },
      {
        $set: {
          name,
          city: CITY,
          latitude: stopCoordinates[name].latitude,
          longitude: stopCoordinates[name].longitude,
          isActive: true,
        },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    )

    stopIdMap.set(name, stop._id)
  }

  console.log(`Stops ready: ${stopIdMap.size}`)

  // 2. Create or update routes and connect their stops.
  const routeIdMap = new Map<string, mongoose.Types.ObjectId>()

  for (const definition of routeDefinitions) {
    const routeStopIds = definition.stops.map((name) => {
      const stopId = stopIdMap.get(name)

      if (!stopId) {
        throw new Error(`Missing stop "${name}" for route ${definition.routeNumber}`)
      }

      return stopId
    })

    const route = await Route.findOneAndUpdate(
      { routeNumber: definition.routeNumber },
      {
        $set: {
          routeName: definition.routeName,
          startPoint: definition.startPoint,
          endPoint: definition.endPoint,
          stops: routeStopIds,
          distance: 0,
          estimatedDuration: 1,
          city: CITY,
          isActive: true,
        },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    )

    routeIdMap.set(definition.routeNumber, route._id)
  }

  console.log(`Routes ready: ${routeIdMap.size}`)

  // 3. Create one clearly labelled demo bus per route.
  let busCount = 0

  for (const definition of routeDefinitions) {
    const routeId = routeIdMap.get(definition.routeNumber)

    if (!routeId) {
      throw new Error(`Missing route ${definition.routeNumber}`)
    }

    const busNumber = `SB-DEMO-${String(busCount + 1).padStart(3, '0')}`

    const bus = await Bus.findOneAndUpdate(
      { busNumber },
      {
        $set: {
          busNumber,
          route: routeId,
          busType: 'ordinary',
          capacity: 50,
          status: 'active',
          isActive: true,
        },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    )

    // 4. Create a sample schedule for this demo bus.
    await Schedule.findOneAndUpdate(
      {
        bus: bus._id,
        route: routeId,
        departureTime: '08:00',
      },
      {
        $set: {
          bus: bus._id,
          route: routeId,
          departureTime: '08:00',
          arrivalTime: '09:00',
          operatingDays: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          frequencyMinutes: 30,
          isActive: true,
        },
      },
      {
        upsert: true,
        setDefaultsOnInsert: true,
      },
    )

    busCount += 1
  }

  console.log(`Demo buses ready: ${busCount}`)
  console.log(`Demo schedules ready: ${busCount}`)
  console.log('GPS records were not created.')
  console.log('SmartBus AI demo data seeding completed.')
}

async function main(): Promise<void> {
  try {
    await seedTransitData()
  } catch (error) {
    console.error('Transit data seeding failed:', error)
    process.exitCode = 1
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await disconnectDatabase()
    }
  }
}

void main()

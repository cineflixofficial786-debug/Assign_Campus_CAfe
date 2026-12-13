# Part B: Where Should the Cafe Keep Its Data?

Muhammad Hassan Iqbal (Roll No. 241923) - CSI-513 Assignment 1

Part B is written analysis only. No database is built into the app.
The answers below use the official documentation of each database.

## Q4: Know Your Databases

Two local databases (AsyncStorage and SQLite, on the phone) and two
cloud databases (Supabase and Firebase Firestore, online).

|  | AsyncStorage (local)<br>https://github.com/react-native-async-storage/async-storage | SQLite (local)<br>https://docs.expo.dev/versions/latest/sdk/sqlite/ | Supabase (cloud)<br>https://supabase.com/docs | Firebase Firestore (cloud)<br>https://firebase.google.com/docs/firestore |
| --- | --- | --- | --- | --- |
| Storage structure | Key-value pairs, not tables | Tabular SQL tables on phone | Tabular SQL Postgres tables online | Object-based NoSQL documents and collections |
| Type of data it handles best | Small simple flexible values | Structured related local records | Structured shared relational data | Flexible nested document data |
| Offline support | Fully offline on device | Fully offline on device | Needs internet; no built-in cache | Caches data, syncs later |
| Ideal use case | Settings, favourites, session state | Cart and local records | Shared menu changed daily | Live shared order updates |
| Scalability | One device, small data | One device, moderate data | Cloud Postgres, scales well | Automatic Google cloud scaling |

## Q5: Decide for the Cafe

For each kind of data I chose one of the four databases above. Each
reason is based on one row of the Q4 table.

**a) The menu and prices, which the cafe owner changes every day -
Supabase.** Reason (ideal use case row): it is a shared menu changed
daily, so when the owner changes a price once, every student sees the
same new price.

**b) The student's favourite items, which stay on the phone -
AsyncStorage.** Reason (offline support row): it is fully offline on
the device, and favourites are only needed by that one student.

**c) The cart, before the order is placed - SQLite.** Reason (type of
data row): a cart is structured local records, like item, quantity
and price in rows, and it should still be there if the app is closed
and opened again.

**d) Confirmed orders, which the cafe staff must see - Firebase
Firestore.** Reason (ideal use case row): it gives live shared order
updates, so an order placed on a student's phone appears for the cafe
staff straight away.

**e) The student's login session - AsyncStorage.** Reason (ideal use
case row): session state is a small value kept on the phone, so the
student stays logged in. This is the session state only, never the
student's password.

### If the cafe's internet is down for an hour

Still work:

- **Favourites (b)** - AsyncStorage is on the phone.
- **Cart (c)** - the saved cart still works in SQLite on the phone,
  although new items cannot be chosen until the menu loads again.
- **Login session (e)** - the session state is already on the phone,
  so the student stays logged in.

Stop:

- **Menu and prices (a)** - Supabase needs internet and has no
  built-in cache in my design, so the app cannot load the menu or
  today's fresh prices.
- **Confirmed orders reaching the staff (d)** - Firestore can cache
  the order on the student's phone, but the cafe staff cannot see it
  until the internet comes back and it syncs. So ordering really
  stops, even if the phone keeps a copy.

### One change so fewer things stop

I would change **the menu (a) from Supabase only to a local SQLite
copy**. When the internet is working, the app downloads the menu and
prices from Supabase and saves them in SQLite on the phone. When the
internet is down, the app reads the menu from SQLite instead.

Why this helps: SQLite is fully offline on the device (offline support
row), so students can still see the menu, use their favourites and
build a cart. The only risk is that the prices are the last-synced
ones, so if the owner changed a price during the outage, students see
the old price until the app syncs again. That is much better than
seeing no menu at all.

After this change, only one thing still stops during the outage:
confirmed orders reaching the cafe staff, because that truly needs
the internet.

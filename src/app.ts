import express, { request } from 'express';
import { engine } from 'express-handlebars';
import session from "express-session";
import route from './routes';
import { config } from "dotenv"
import sessionUser from './middlewares/user.middleware';
import { create } from 'express-handlebars';
import moment from 'moment';
config()
const app = express().disable("x-powered-by");
const port = 3000;
export type UID = {
  id: number,
  username: String
  email: string,
  role: string,

}
export type Notification = {
  id: number;
  tittle: string;
  createdAt: Date;
  updatedAt: Date;
  Sender: string;
  information: string;
  isSeen: boolean;
};
declare module "express-session" {
  interface SessionData {
    user: UID;
    notification: Notification[];
  }
}
app.use(session({
  secret: process.env.JWT_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 100  // 7 day
  }
}))

const hbs = create({
  // Specify helpers which are only registered on this instance.
  helpers: {
    not: function (value) {
      return !value;
    },
    json: (context) => JSON.stringify(context, (_, value) =>
      typeof value === 'bigint' ? Number(value) : value
    ),
    isAdmin: function (value) {
      return value == "admin";
    },
    getNotification: function (value) {
      return value.filter(item => !item.isSeen).length;
    },
    formatDate(datetime, format) {
      return moment(datetime).format(format);
    },
    increaStt(value) {
      return value.map((item, index) => ({ stt: index + 1, ...item }))
    },
    compare(source, target) {
      return source == target
    },
    status(value) {
      return value ? "Đã thanh toán" : "Chưa thanh toán"
    },
    currentpage(current, target) {
      return Number(current) == Number(target) ? "active" : "";
    },

  }
});

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(__dirname + "/public"))

app.engine('handlebars', hbs.engine);
app.set('view engine', 'handlebars');
app.set('views', __dirname + '/views');

app.use(sessionUser); //middleware
route(app)

app.listen(port, () => {
  return console.log(`Express is listening at http://localhost:${port}`);
});

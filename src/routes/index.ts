import { Express } from "express"
import homeRouter from "./home.router";
import authenticationRouter from "./authentication.router";
import courseRouter from "./course.router"
import cartRouter from "./cart.router"
import payRouter from "./pay.router"
import contactRouter from "./contact.router"
import notificationRouter from "./notification.router"
import statisticalRouter from "./statistical.router"

function route(app: Express) {
    app.use('/home', homeRouter)
    app.use('/authentication', authenticationRouter)
    app.use('/course', courseRouter)
    app.use('/cart', cartRouter)
    app.use('/pay', payRouter)
    app.use('/contact', contactRouter)
    app.use('/notification', notificationRouter)
    app.use('/statistical', statisticalRouter)
}

export default route
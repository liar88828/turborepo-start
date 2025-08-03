import express, { Router} from 'express'
import { prisma } from '@repo/database'

const routeTest: Router = express.Router()

routeTest.get('/', async(req, res) => {
	return res.json({
		message: 'from prisma',
		data: await prisma.user.findMany(),
	})
})
export default routeTest
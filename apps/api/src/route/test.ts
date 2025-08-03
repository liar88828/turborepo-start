import express, { Router } from 'express'
import { prisma } from '@repo/database'
import { add } from '@repo/lib'

const routeTest: Router = express.Router()

routeTest.get('/', async (req, res) => {
	return res.json({
		message: 'from prisma',
		data: await prisma.user.findMany(),
		test_x: add(1, 2),
	})
})
export default routeTest

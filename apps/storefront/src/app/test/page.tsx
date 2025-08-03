import { prisma } from '@repo/database'
import { add } from '@repo/lib'

export default async function IndexPage() {
	const users = await prisma.user.findMany()

	return (
		<div>
			<h1>Hello World</h1>
			<h1>from lib { add(1,2)}</h1>
			<pre>{JSON.stringify(users, null, 2)}</pre>
		</div>
	)
}

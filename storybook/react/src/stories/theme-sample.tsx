import { Button } from "@/components/ui/button"
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"

/** A small cross-section of components to judge a theme at a glance. */
export function ThemeSample() {
	return (
		<div className="flex max-w-3xl flex-col gap-6">
			<div className="flex flex-wrap gap-3">
				<Button>Primary</Button>
				<Button variant="secondary">Secondary</Button>
				<Button variant="outline">Outline</Button>
				<Button variant="ghost">Ghost</Button>
				<Button variant="link">Link</Button>
				<Button variant="destructive">Destructive</Button>
			</div>
			<Card>
				<CardHeader>
					<CardTitle>Card title</CardTitle>
					<CardDescription>Muted description text on the card surface.</CardDescription>
				</CardHeader>
				<CardContent>
					<p className="text-sm">Body copy uses the foreground token and the sans font.</p>
				</CardContent>
				<CardFooter className="gap-2">
					<Button size="sm">Confirm</Button>
					<Button size="sm" variant="outline">
						Cancel
					</Button>
				</CardFooter>
			</Card>
		</div>
	)
}

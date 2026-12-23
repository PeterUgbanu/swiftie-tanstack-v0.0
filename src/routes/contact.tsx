import { createFileRoute } from '@tanstack/react-router';
import { CONTACT_US_IMAGE } from '#/lib/images';
import { MarketingShell } from '#/components/shared/marketing-shell';
import { Label } from '#/components/ui/label';
import { Input } from '#/components/ui/input';
import { Button } from '#/components/ui/button';

export const Route = createFileRoute('/contact')({ component: Contact })

function Contact() {
    return (
        <MarketingShell>
            <div className="px-6 flex flex-col justify-center items-center md:px-20">
                <div className="w-full flex items-center justify-center mb-10">
                    <div className="w-full max-w-6xl">
                        <img src={CONTACT_US_IMAGE} alt="contact us image" className="object-cover w-full" />
                    </div>
                </div>
                <p className="purple-text-gradient text-xl mb-10 font-bold">Let's start a conversation</p>
                <div className="w-full flex justify-center items-center">
                    <form className="space-y-4 w-full max-w-2xl">
                        <div className="w-full space-y-4">
                            <div>
                                <Label htmlFor="firstname">First Name</Label>
                                <Input type="text" name="firstname" id="firstname" placeholder="John" className="mt-1" />
                            </div>
                            <div>
                                <Label htmlFor="lastname">Last Name</Label>
                                <Input type="text" name="lastname" id="lastname" placeholder="Okafor" className="mt-1" />
                            </div>
                            <div>
                                <Label htmlFor="email">E-mail address</Label>
                                <Input type="email" name="email" id="email" placeholder="johnokafor@email.com" className="mt-1" />
                            </div>
                            <div>
                                <Label htmlFor="country">Country</Label>
                                <Input type="text" name="country" id="country" placeholder="Nigeria" className="mt-1" />
                            </div>
                            <div>
                                <Label htmlFor="state">State</Label>
                                <Input type="text" name="state" id="state" placeholder="Abia" className="mt-1" />
                            </div>
                            <div>
                                <Label htmlFor="phone">Phone number</Label>
                                <Input type="phone" name="phone" id="phone" placeholder="08100088899" className="mt-1" />
                            </div>
                            <div>
                                <Label htmlFor="comment">Comments</Label>
                                <textarea name="comment" id="comment" rows={4} className="mt-1 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
                            </div>
                        </div>
                        <div className="max-w-2xl">
                            <Button type="submit">Submit Comment</Button>
                        </div>
                    </form>
                </div>
            </div>
        </MarketingShell>
    );
}

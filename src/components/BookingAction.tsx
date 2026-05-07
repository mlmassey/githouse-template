import { useState, useEffect } from 'react';
import { Affix, Button, Transition, Menu } from '@mantine/core';
import { useClipboard } from '@mantine/hooks';
import { IconMail, IconBrandGmail, IconCopy, IconCheck } from '@tabler/icons-react';

export function BookingAction() {
  const [email, setEmail] = useState<string>('owner@example.com');
  const [loading, setLoading] = useState(true);
  const clipboard = useClipboard({ timeout: 2000 });

  useEffect(() => {
    // Attempt to determine the GitHub username for email lookup
    let username = 'mattmassey'; 
    const hostname = window.location.hostname;
    
    if (hostname.includes('.github.io')) {
      username = hostname.split('.')[0];
    }

    fetch(`https://api.github.com/users/${username}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.email) {
          setEmail(data.email);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const subject = encodeURIComponent('Booking Inquiry: The Glasshouse Retreat');
  const body = encodeURIComponent('Hi there,\n\nI would like to book your property. Are there dates available?\n\nThanks!');
  const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;

  return (
    <Affix position={{ bottom: 20, right: 20 }}>
      <Transition transition="slide-up" mounted={true}>
        {(transitionStyles) => (
          <Menu shadow="xl" width={220} position="top-end" withArrow>
            <Menu.Target>
              <Button
                size="xl"
                radius="xl"
                style={{ ...transitionStyles, boxShadow: 'var(--mantine-shadow-xl)' }}
                leftSection={<IconMail size="1.5rem" />}
                loading={loading}
              >
                Book Now
              </Button>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Label>Contact {email}</Menu.Label>
              <Menu.Item component="a" href={mailtoLink} leftSection={<IconMail size="1rem" />}>
                Default Mail App
              </Menu.Item>
              <Menu.Item component="a" href={gmailLink} target="_blank" leftSection={<IconBrandGmail size="1rem" />}>
                Open in Gmail
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item onClick={() => clipboard.copy(email)} leftSection={clipboard.copied ? <IconCheck size="1rem" color="green" /> : <IconCopy size="1rem" />}>
                {clipboard.copied ? 'Copied!' : 'Copy Email'}
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        )}
      </Transition>
    </Affix>
  );
}

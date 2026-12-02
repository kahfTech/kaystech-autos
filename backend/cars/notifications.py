from django.conf import settings
from django.core.mail import send_mail


def notify_team(subject, lines):
    """Emails the Kaystech Autos team. A mail problem never stops the visitor's request."""
    send_mail(
        subject=subject,
        message='\n'.join(lines),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[settings.TEAM_EMAIL],
        fail_silently=True,
    )

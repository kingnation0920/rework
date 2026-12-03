export function getProfileDisplayName(email: string | undefined): string {
  if (!email) {
    return 'member';
  }

  return email.split('@')[0] || 'member';
}

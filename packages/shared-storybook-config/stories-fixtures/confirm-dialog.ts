export interface ConfirmDialogFixture {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
}

export const confirmDeleteFixture: ConfirmDialogFixture = {
  title: 'Delete item',
  message: 'This action cannot be undone. Are you sure you want to delete this item?',
  confirmLabel: 'Delete',
  cancelLabel: 'Cancel',
};

export const confirmLogoutFixture: ConfirmDialogFixture = {
  title: 'Log out',
  message: 'You will need to sign in again to access your account.',
  confirmLabel: 'Log out',
  cancelLabel: 'Stay signed in',
};

import { test } from '@playwright/test';

import userData from '../test-data/userData.json';
import { CheckoutPage } from '../pages/CheckoutPage';

test.skip('Checkout Form Submission',async ({ page }) => {

    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.goto();

    // Fill Personal Details
    await checkoutPage.fillPersonalDetails(
        userData.personalDetails
    );

    // Fill Address Details
    await checkoutPage.fillAddressDetails(
        userData.addressDetails
    );

    // Submit Form
    await checkoutPage.clickSubmit();

    // Validation
    await checkoutPage.validateSuccessPage();
});
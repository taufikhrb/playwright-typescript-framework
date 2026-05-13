import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {

    readonly page: Page;

    // Personal Details Locators
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly phoneInput: Locator;

    // Address Details Locators
    readonly address1Input: Locator;
    readonly address2Input: Locator;
    readonly cityInput: Locator;
    readonly stateInput: Locator;
    readonly pincodeInput: Locator;
    readonly countryInput: Locator;

    // Button
    readonly submitButton: Locator;

    constructor(page: Page) {

        this.page = page;

        // Personal Details
        this.firstNameInput = page.locator('#firstName');

        this.lastNameInput = page.locator('#lastName');

        this.emailInput = page.locator('#email');

        this.phoneInput = page.locator('#phone');

        // Address Details
        this.address1Input = page.locator('#address1');

        this.address2Input = page.locator('#address2');

        this.cityInput = page.locator('#city');

        this.stateInput = page.locator('#state');

        this.pincodeInput = page.locator('#pincode');

        this.countryInput = page.locator('#country');

        // Button
        this.submitButton = page.locator('#submit');
    }

    async goto() {

        await this.page.goto('/checkout');
    }

    async fillPersonalDetails(personalDetails: any) {

        await this.firstNameInput.fill(
            personalDetails.firstName
        );

        await this.lastNameInput.fill(
            personalDetails.lastName
        );

        await this.emailInput.fill(
            personalDetails.email
        );

        await this.phoneInput.fill(
            personalDetails.phoneNumber
        );
    }

    async fillAddressDetails(addressDetails: any) {

        await this.address1Input.fill(
            addressDetails.addressLine1
        );

        await this.address2Input.fill(
            addressDetails.addressLine2
        );

        await this.cityInput.fill(
            addressDetails.city
        );

        await this.stateInput.fill(
            addressDetails.state
        );

        await this.pincodeInput.fill(
            addressDetails.pincode
        );

        await this.countryInput.fill(
            addressDetails.country
        );
    }

    async clickSubmit() {

        await this.submitButton.click();
    }

    async validateSuccessPage() {

        await expect(this.page).toHaveURL(/success/);
    }
}
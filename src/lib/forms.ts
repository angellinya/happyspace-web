/**
 * Form submissions are sent to Web3Forms (https://web3forms.com), which emails
 * each one to the address the access key was created with.
 *
 * The access key is public by design (it can only be used to send a message
 * to that inbox), so it is safe to keep here. To change the receiving inbox,
 * create a new key on web3forms.com and paste it below.
 */
export const WEB3FORMS_ACCESS_KEY = 'd3810e73-e063-4118-96b5-3376733ee24a';
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

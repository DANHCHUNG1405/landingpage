// Test utility function trong console
import { getImageUrl, getVideoUrl } from './imageUtils';

// Test cases
console.log('=== Testing getImageUrl ===');
console.log('Full URL (https):', getImageUrl('https://example.com/image.jpg'));
console.log('Full URL (http):', getImageUrl('http://example.com/image.jpg'));
console.log('Relative path with slash:', getImageUrl('/uploads/image.jpg'));
console.log('Relative path without slash:', getImageUrl('uploads/image.jpg'));
console.log('Empty string:', getImageUrl(''));
console.log('Undefined:', getImageUrl(undefined));

console.log('\n=== Testing getVideoUrl ===');
console.log('Full URL (https):', getVideoUrl('https://example.com/video.mp4'));
console.log('Full URL (http):', getVideoUrl('http://example.com/video.mp4'));
console.log('Relative path with slash:', getVideoUrl('/uploads/video.mp4'));
console.log('Relative path without slash:', getVideoUrl('uploads/video.mp4'));
console.log('Empty string:', getVideoUrl(''));
console.log('Undefined:', getVideoUrl(undefined));

export { getImageUrl, getVideoUrl };
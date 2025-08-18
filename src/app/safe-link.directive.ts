import { Directive, ElementRef, input } from '@angular/core';

@Directive({
  selector: 'a[appSafeLink]',
  standalone: true,
  host: { '(click)': 'onConfirmLeavePage($event)' },
})
export class SafeLinkDirective {
  queryParam = input('myApp');
  constructor(private hostRef: ElementRef<HTMLAnchorElement>) {}

  onConfirmLeavePage(event: MouseEvent) {
    const wantsToLeave = window.confirm('Do you want to leave?');
    if (wantsToLeave) {
      const address = this.hostRef.nativeElement.href;
      this.hostRef.nativeElement.href = address + '?from=' + this.queryParam();
      return;
    }
    event.preventDefault();
  }
}

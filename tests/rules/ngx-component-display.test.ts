import rule from '../../lib/rules/ngx-component-display.js';
import { untypedRuleTester } from '../rule-tester';
import type { RuleModule } from '@typescript-eslint/utils/ts-eslint';

untypedRuleTester.run('ngx-component-display', rule as RuleModule<string, readonly unknown[]>, {
  valid: [
    {
      code: '@Directive() class MyDirective {}',
    },
    {
      // Ignored by default ignore regex (Dialog/Modal suffix).
      code: '@Component({}) class UserDialogComponent {}',
    },
    {
      code: `
        @Component({})
        class UserComponent {
          @HostBinding('class.cds-display-inline')
          readonly cdsDisplay = true;
        }
      `,
    },
    {
      // Custom propertyName can be configured.
      code: `
        @Component({})
        class UserComponent {
          @HostBinding('class.cds-display-block')
          readonly displayMode = true;
        }
      `,
      options: [{ propertyName: 'displayMode' }],
    },
    {
      // Custom ignore regex.
      code: '@Component({}) class UserPanelComponent {}',
      options: [{ ignore: 'PanelComponent$' }],
    },
    {
      // Display mode declared in the host metadata.
      code: `@Component({ host: { class: 'cds-display-block' } }) class UserComponent {}`,
    },
    {
      code: `@Component({ host: { class: 'cds-display-inline' } }) class UserComponent {}`,
    },
    {
      code: `@Component({ host: { 'class': 'cds-display-inline-block' } }) class UserComponent {}`,
    },
    {
      // Any cds-display-* class is accepted.
      code: `@Component({ host: { class: 'cds-display-flex' } }) class UserComponent {}`,
    },
    {
      code: `@Component({ host: { class: 'cds-display-foo' } }) class UserComponent {}`,
    },
    {
      // Display class among other host classes, in a template literal.
      code: '@Component({ host: { class: `h-100  cds-display-block\tw-100` } }) class UserComponent {}',
    },
    {
      // Host class does not need the display property, whatever its configured name.
      code: `@Component({ host: { class: 'cds-display-block' } }) class UserComponent {}`,
      options: [{ propertyName: 'displayMode' }],
    },
    {
      // Both forms may coexist.
      code: `
        @Component({ host: { class: 'cds-display-block' } })
        class UserComponent {
          @HostBinding('class.cds-display-block')
          readonly cdsDisplay = true;
        }
      `,
    },
  ],
  invalid: [
    {
      code: '@Component({}) class UserComponent {}',
      errors: [{ messageId: 'missingProperty' }],
    },
    {
      // Host classes without a display class.
      code: `@Component({ host: { class: 'h-100 cds-display' } }) class UserComponent {}`,
      errors: [{ messageId: 'missingProperty' }],
    },
    {
      // The cds-display- prefix alone is not a display class.
      code: `@Component({ host: { class: 'cds-display-' } }) class UserComponent {}`,
      errors: [{ messageId: 'missingProperty' }],
    },
    {
      // Only static host classes are read.
      code: '@Component({ host: { class: `${displayClass}` } }) class UserComponent {}',
      errors: [{ messageId: 'missingProperty' }],
    },
    {
      code: `@Component({ host: { '[class]': 'cds-display-block' } }) class UserComponent {}`,
      errors: [{ messageId: 'missingProperty' }],
    },
    {
      // When both forms are present, the display property is still checked.
      code: `
        @Component({ host: { class: 'cds-display-block' } })
        class UserComponent {
          @HostBinding('class.cds-display-block')
          readonly cdsDisplay = false;
        }
      `,
      errors: [{ messageId: 'invalidValue' }],
    },
    {
      // Non-call decorator syntax should not crash and is treated as a component.
      code: '@Component class UserComponent {}',
      errors: [{ messageId: 'missingProperty' }],
    },
    {
      code: `
        @Component({})
        class UserComponent {
          @HostBinding('class.cds-display-block')
          cdsDisplay = true;
        }
      `,
      errors: [{ messageId: 'missingReadonly' }],
    },
    {
      code: `
        @Component({})
        class UserComponent {
          @HostBinding('class.cds-display-block')
          readonly cdsDisplay = false;
        }
      `,
      errors: [{ messageId: 'invalidValue' }],
    },
    {
      // Missing initializer should fail with invalidValue rather than crash.
      code: `
        @Component({})
        class UserComponent {
          @HostBinding('class.cds-display-block')
          readonly cdsDisplay;
        }
      `,
      errors: [{ messageId: 'invalidValue' }],
    },
    {
      code: `
        @Component({})
        class UserComponent {
          readonly cdsDisplay = true;
        }
      `,
      errors: [{ messageId: 'missingDecorator' }],
    },
    {
      code: `
        @Component({})
        class UserComponent {
          @HostBinding('class.not-display')
          readonly cdsDisplay = true;
        }
      `,
      errors: [{ messageId: 'invalidDecoratorValue' }],
    },
    {
      // HostBinding without arguments should fail with invalidDecoratorValue.
      code: `
        @Component({})
        class UserComponent {
          @HostBinding
          readonly cdsDisplay = true;
        }
      `,
      errors: [{ messageId: 'invalidDecoratorValue' }],
    },
    {
      // Non-literal argument should fail with invalidDecoratorValue instead of crashing.
      code: `
        const hostClass = 'class.cds-display-block';
        @Component({})
        class UserComponent {
          @HostBinding(hostClass)
          readonly cdsDisplay = true;
        }
      `,
      errors: [{ messageId: 'invalidDecoratorValue' }],
    },
  ],
});

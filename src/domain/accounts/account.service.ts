import type { Account } from "./account.schema";

const accountsByUsername = new Map<string, Account>();
const accountsByDisplay = new Map<string, Account>();

export class AccountService {
  // authworldlogin / getaccountauth
  async authenticate(
    username: string,
    password: string
  ): Promise<Account | null> {
    // TODO: integrar com Mongo, hash etc.
    const normalized = username.toLowerCase();

    const existing = accountsByUsername.get(normalized);
    if (!existing) {
      // por enquanto, não cria conta automática pra não mascarar erro
      return null;
    }

    // Aqui deveria validar senha; por enquanto considera tudo ok.
    return existing;
  }

  async getByUsername(username: string): Promise<Account | null> {
    const normalized = username.toLowerCase();
    return accountsByUsername.get(normalized) ?? null;
  }

  async getByDisplayName(displayName: string): Promise<Account | null> {
    const key = displayName.toLowerCase();
    return accountsByDisplay.get(key) ?? null;
  }

  async upsertAccount(account: Account): Promise<Account> {
    const normalized = account.username.toLowerCase();
    const display = account.displayName.toLowerCase();

    accountsByUsername.set(normalized, account);
    accountsByDisplay.set(display, account);
    return account;
  }
}

export const accountService = new AccountService();

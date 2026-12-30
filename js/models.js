// models.js – các lớp của ứng dụng

// Lớp cha: một giao dịch bất kỳ
class Transaction {
    constructor(id, title, amount, category, date) {
        this.id = id;
        this.title = title;
        this.amount = amount;       // luôn là số dương
        this.category = category;
        this.date = date;           // dạng "YYYY-MM-DD"
    }

    getType() {
        return "Giao dịch";
    }

    // Số tiền có dấu: khoản thu dương, khoản chi âm
    getSignedAmount() {
        return 0;
    }

    isExpense() {
        return false;
    }

    toText() {
        return "#" + this.id + "  " + formatDate(this.date) + "  " + this.getType() + "  " +
            this.category + " – " + this.title + ": " + formatMoney(this.getSignedAmount());
    }
}

class Income extends Transaction {
    getType() {
        return "Thu";
    }

    getSignedAmount() {
        return this.amount;
    }
}

class Expense extends Transaction {
    getType() {
        return "Chi";
    }

    getSignedAmount() {
        return -this.amount;
    }

    isExpense() {
        return true;
    }
}

// Ví tiền: quản lý danh sách giao dịch (bao gói)
class Wallet {
    #transactions = [];
    #nextId = 1;

    constructor(owner) {
        this.owner = owner;
    }

    // type: "income" hoặc "expense". Trả về giao dịch vừa tạo, hoặc null nếu loại không hợp lệ
    addTransaction(type, title, amount, category, date) {
        let transaction;
        switch (type) {
            case "income":
                transaction = new Income(this.#nextId, title, amount, category, date);
                break;
            case "expense":
                transaction = new Expense(this.#nextId, title, amount, category, date);
                break;
            default:
                return null;
        }
        this.#transactions.push(transaction);
        this.#nextId++;
        return transaction;
    }

    getTransactions() {
        return this.#transactions.concat();
    }

    getCount() {
        return this.#transactions.length;
    }

    getBalance() {
        let balance = 0;
        for (const transaction of this.#transactions) {
            balance += transaction.getSignedAmount();     // đa hình
        }
        return balance;
    }

    getTotalIncome() {
        let total = 0;
        for (const transaction of this.#transactions) {
            if (!transaction.isExpense()) {
                total += transaction.amount;
            }
        }
        return total;
    }

    getTotalExpense() {
        let total = 0;
        for (const transaction of this.#transactions) {
            if (transaction.isExpense()) {
                total += transaction.amount;
            }
        }
        return total;
    }

    // Mảng tổng chi theo từng danh mục, cùng thứ tự với CATEGORIES
    getExpenseByCategory(monthKey) {
        const totals = [];
        for (let i = 0; i < CATEGORIES.length; i++) {
            totals.push(0);
        }
        for (const transaction of this.#transactions) {
            if (transaction.isExpense() && (monthKey === "" || getMonthKey(transaction.date) === monthKey)) {
                for (let i = 0; i < CATEGORIES.length; i++) {
                    if (CATEGORIES[i] === transaction.category) {
                        totals[i] += transaction.amount;
                    }
                }
            }
        }
        return totals;
    }
}
class CreateAuditLogs < ActiveRecord::Migration[7.1]
  def change
    create_table :audit_logs do |t|
      t.references :user, foreign_key: true
      t.string :action
      t.string :record_type
      t.bigint :record_id
      t.text :changes_made

      t.timestamps
    end
  end
end
